import * as express from "express"
import {db} from "../db.ts"
import Utilities from "./Utilities.ts"
import {v7 as uuidv7} from "uuid"
import TimestampController from "./TimestampController.ts"

const ContentController = {
    async create(req: express.Request, res: express.Response) {

        if(!res.locals.userId) {
            return res.status(403).send({error:"Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        // if (handler?.UserStatus !== "admin") {
        //     return res.status(403).send({error: "Access Denied, missing credentials"})
        // }
        if (!handler) {
            console.log("no handler")
            return res.status(403).send({error:"Access denied!"})
        }

        //Check content
        const requiredFields = ['Title', 'ImageData', 'CategoryID']
        const missingFields = requiredFields.filter(field => !req.body[field]);
        if (missingFields.length > 0) {
            return res.status(400).send({
                error: "Missing parameters, please review data",
                missing: missingFields
            })
        }

        let categoryId = req.body?.CategoryID

        const checkCategoryID = await db.categories.findByPk(categoryId)
        if (!checkCategoryID) {
            categoryId = null
        }

        const newContent = {
            id: uuidv7(),
            UserID: res.locals.userId,
            Title: req.body.Title,
            ImageData: req.body.ImageData,
            CategoryID: categoryId,
            TotalRatingScore: 0,
            RateCounter: 0,
            createdAt: new Date(),
            updatedAt: new Date()
        }

        const createdContent = await db.contents.create(newContent)

        return res
        .location(`${Utilities.getBaseURL(req)}/contents/${createdContent.id}`)
        .send({"OK":"OK"})
        .status(201);
    },
    async getall(req: express.Request, res: express.Response) {
        const content = await db.contents.findAll();
        return res.status(200).send(
            content.map(
                ({id, Title, ImageData, CategoryID, TotalRatingScore, RateCounter}) =>
                {return {id, Title, ImageData, CategoryID, TotalRatingScore, RateCounter}}
            )
        )
    },
    async getById(req: express.Request, res: express.Response) {
        const content = await ContentController.getContent(req, res)
        if(!content) {
            return
        }
        return res.status(200).send(content)
    },

    async modifyByID(req: express.Request, res: express.Response) {
        
        if(!res.locals.userId) {
            return res.status(403).send({error:"Access Denied"})
        }
        // Must be comment creator
        const handler = await db.users.findByPk(res.locals.userId)
        if (!handler) {
            console.log("no handler")
            return res.status(403).send({error:"Access denied!"})
        }

        const contentToBeModified = await ContentController.getContent(req, res)
        if (!contentToBeModified) {
            return res.status(404).send({error: `Content with this ID is not found. ${req.params.id}`})
        }

        if (handler?.id !== contentToBeModified.UserID) {
            return res.status(403).send({error: "Access Denied"})
        }

        const requiredFields = ['Title', 'CategoryID']
        const missingFields = requiredFields.filter(field => !req.body[field]);
        if (missingFields.length > 0) {
            return res.status(400).send({
                error:"Missing parameters, recheck input data",
                missing: missingFields
            })
        }

        let categoryId = req.body?.CategoryID

        const checkCategoryID = await db.categories.findByPk(categoryId)
        if (!checkCategoryID) {
            categoryId = contentToBeModified.CategoryID
        }

        const modifiedContent = {
            Title: req.body.Title || contentToBeModified.Title,
            ImageData: req.body.ImageData || contentToBeModified.ImageData,
            CategoryID: categoryId
        }

        await db.contents.update(modifiedContent, {where: {id: req.params.id}})

        return res.location(`${Utilities.getBaseURL(req)}/contents/${contentToBeModified}`)
        .status(201)
        .send(modifiedContent)
    },

    async deleteById(req: express.Request, res: express.Response) {
        // must be admin
        if(!res.locals.userId) {
            return res.status(403).send({error:"Access Denied"})
        }
        // Must be admin or comment owner
        const handler = await db.users.findByPk(res.locals.userId)
        if (!handler) {
            console.log("no handler")
            return res.status(403).send({error:"Access denied!"})
        }

        if (!req.params.id) {
            return res.status(400).send({error:"No id provided."})
        }

        const contentToBeDeleted = await ContentController.getContent(req, res)
        if (!contentToBeDeleted) {
            return;
        }

        if (handler?.UserStatus !== "admin") {
            if (handler.id !== contentToBeDeleted?.UserID) {
                return res.status(403).send({error: "Access Denied"})
            }            
        }
        
        await contentToBeDeleted.destroy();
        return res.status(204).send({error:"No content"})
    },

    async getContent (req: express.Request, res: express.Response) {
            let contentID: string = req.params.id as string
            const content = await db.contents.findByPk(contentID)
            if (!content) {
                res.status(404).send({
                    error: `Content with this id does not exist: ${contentID}`
                })
                return null
            }
            return content
        },

    async rateContentById (req: express.Request, res: express.Response) {
        // Must be user
        if(!res.locals.userId) {
            return res.status(403).send({error:"Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (!handler) {
            console.log("no handler")
            return res.status(403).send({error: "Access Denied, please login!"})
        }

        const contentToBeRated = await ContentController.getContent(req, res)
        if (!contentToBeRated) {
            return;
        }
        
        const requiredFields = ['TotalRatingScore']
        const missingFields = requiredFields.filter(field => !req.body[field]);
        if (missingFields.length > 0) {
            return res.status(400).send({
                error:"Missing parameters, recheck input data",
                missing: missingFields
            })
        }

        const addedRating = req.body.TotalRatingScore
        let addedCounter = 0
        if (typeof addedRating !== "number" || !Number.isInteger(addedRating) || addedRating > 5 || addedRating <= 0) {
            return res.status(400).send({error: "Incorrect parameters"})
        }
        addedCounter = 1
            
        const createdTimestamp = await TimestampController.createRecord(
            res.locals.userId,
            contentToBeRated.id
        );

        if(createdTimestamp === "exists") {
            return res.status(409).send({ error: "You have already rated this content today!" });
        } else if (createdTimestamp === "conflict") {
            return res.status(404).send({ error: "ContentID or UserID not found!"
        })};

        const ratedContent = {
            Title: contentToBeRated.Title,
            ImageData: contentToBeRated.ImageData,
            CategoryID: contentToBeRated.CategoryID,
            TotalRatingScore: contentToBeRated.TotalRatingScore + addedRating,
            RateCounter: contentToBeRated.RateCounter + addedCounter,
            createdAt: contentToBeRated.createdAt,
            updatedAt: contentToBeRated.updatedAt,
        }

        await db.contents.update(ratedContent, {
            where: {id: req.params.id},
            silent: true,
        })

        return res.location(`${Utilities.getBaseURL(req)}/contents/${contentToBeRated}.id`)
        .status(201)
        .send(ratedContent)
    },

    async getContentByUserId (req: express.Request, res: express.Response) {
        const searchUserId = req.params.UserID as string;
        
        const confirmID = await db.users.findByPk(searchUserId)
        if (!confirmID) {
            return res.status(404).send({error: `User ID ${searchUserId} not found`})
        }

        const content = await db.contents.findAll({where: {UserID: searchUserId}});
        if (!content?.length) {
            return res.status(404).send({error: `No content`})
        }

        return res.status(200).send(
            content.map(
                ({id, Title, ImageData, CategoryID, TotalRatingScore, RateCounter}) =>
                {return {id, Title, ImageData, CategoryID, TotalRatingScore, RateCounter}}
            )
        )
    },

    async getContentByCategoryId (req: express.Request, res: express.Response) {
        const searchCategoryId = req.params.CategoryID as string;
        
        const confirmID = await db.categories.findByPk(searchCategoryId)
        if (!confirmID) {
            return res.status(404).send({error: `Category ID ${searchCategoryId} not found`})
        }

        const content = await db.contents.findAll({where: {CategoryID: searchCategoryId}});
        if (!content?.length) {
            return res.status(404).send({error: `No content`})
        }

        return res.status(200).send(
            content.map(
                ({id, Title, ImageData, CategoryID, TotalRatingScore, RateCounter}) =>
                {return {id, Title, ImageData, CategoryID, TotalRatingScore, RateCounter}}
            )
        )
    },
}

export default ContentController
import * as express from "express"
import {db} from "../db.ts"
import Utilities from "./Utilities.ts"
import {v7 as uuidv7} from "uuid"
import {Content} from "../models/Content.ts"
import { where } from "sequelize"
import { error } from "node:console"

const ContentController = {
    async create(req: express.Request, res: express.Response) {
        //Must be admin
        if(!res.locals.userId) {
            return res.status(403).send({error:"Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error: "Access Denied, missing credentials"})
        }

        //Check content
        const requiredFields = ['Title', 'ImageFile', 'Category']
        const missingFields = requiredFields.filter(field => !req.body[field]);
        if (missingFields.length > 0) {
            return res.status(400).send({
                error: "Missing parameters, please review data",
                missing: missingFields
            })
        }

        const newContent = {
            id: uuidv7(),
            Title: req.body.Title,
            ImageFile: req.body.ImageFile,
            Category: req.body.Category,
            //Image pildi db'sse tuleb teha eraldi controller või muuta ERD, et pildi data otse db'sse
            ImageId: req.body.ImageId!,
            TotalRatingScore: 0,
            RateCounter: 0,
            createdAt: new Date(),
            modifiedAt: new Date()
        }

        const createdContent = await db.content.create(newContent)

        return res
        .location(`${Utilities.getBaseURL(req)}/content/${createdContent.id}`)
        .send({"OK":"OK"})
        .status(201);
    },
    async getall(req: express.Request, res: express.Response) {
        const content = await db.content.findAll();
        return res.status(200).send(
            content.map(
                ({id, Title, ImageId, TotalRatingScore, RateCounter}) =>
                {return {id, Title, ImageId, TotalRatingScore, RateCounter}}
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
        // must be admin
        if(!res.locals.userId) {
            return res.status(403).send({error:"Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error: "Access Denied, missing credentials"})
        }

        const requiredFields = ['Title', 'ImageFile', 'Category']
        const missingFields = requiredFields.filter(field => !req.body[field]);
        if (missingFields.length > 0) {
            return res.status(400).send({
                error:"Missing parameters, recheck input data",
                missing: missingFields
            })
        }

        const contentToBeModified = await ContentController.getContent(req, res)
        if (!contentToBeModified) {
            return res.status(404).send({error: `Content with this ID is not found. ${req.params.id}`})
        }

        const modifiedContent = {
            Title: req.body.Title || contentToBeModified.Title,
            //Pildi muutmine võibolla peab muutma kuidas käib
            ImageFile: req.body.ImageFile || contentToBeModified.ImageFile,
            Category: req.body.Category || contentToBeModified.Category
        }

        await db.content.update(modifiedContent, {where: {id: req.params.id}})

        return res.location(`${Utilities.getBaseURL(req)}/movies/${contentToBeModified}`)
        .status(201)
        .send(modifiedContent)
    },

    async deleteById(req: express.Request, res: express.Response) {
        // must be admin
        if(!res.locals.userId) {
            return res.status(403).send({error:"Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error: "Access Denied, missing credentials"})
        }

        if (req.params.id) {
            return res.status(400).send({error:"No id provided."})
        }

        const contentToBeDeleted = await ContentController.getContent(req, res)
        if (!contentToBeDeleted) {
            return;
        }
        await contentToBeDeleted.destroy();
        return res.status(204).send({error:"No content"})
    },

    async getContent (req: express.Request, res: express.Response) {
            let contentID: string = req.params.id as string
            const content = await db.content.findByPk(contentID)
            if (!content) {
                res.status(404).send({
                    error: `Content with this id does not exist: ${contentID}`
                })
                return null
            }
            return content
        },
}

export default ContentController
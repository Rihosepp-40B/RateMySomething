
import * as express from "express"
import {db} from "../db.ts"
import Utilities from "./Utilities.ts"
import {v7 as uuidv7} from "uuid"

const CommentController = {
    async create(req: express.Request, res: express.Response) {
        //Must be registered user
        if(!res.locals.userId) {
            return res.status(403).send({error:"Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (!handler) {
            return res.status(403).send({error: "Access Denied, please login!"})
        }

        //Check content
        const requiredFields = ['Comment']
        const missingFields = requiredFields.filter(field => !req.body[field]);
        if (missingFields.length > 0) {
            return res.status(400).send({
                error: "Missing parameters, please review data",
                missing: missingFields
            })
        }

        const newComment = {
            id: uuidv7(),
            UserID: res.locals.userId,
            ContentID: req.body.ContentID,
            Comment: req.body.Comment,
            createdAt: new Date(),
            updatedAt: new Date()
        }

        const createdComment = await db.comments.create(newComment)

        return res
        .location(`${Utilities.getBaseURL(req)}/comment/${createdComment.id}`)
        .send({"OK":"OK"})
        .status(201);
    },

    async getall(req: express.Request, res: express.Response) {  
        const comments = await db.comments.findAll();
        return res.status(200).send(
            comments.map(
                ({id, ContentID, Comment}) =>
                    {return {id, ContentID, Comment}} 
            ))
               
    },
    
    async getById(req: express.Request, res: express.Response) {
        if (!res.locals.userId) {
            console.log("no userid")
            return res.status(403).send({error:"Access Denied"})
        }
        // Must be admin
        const handler = await db.users.findByPk(res.locals.userId)
        if (!handler) {
            console.log("no handler")
            return res.status(403).send({error:"Access denied!"})
        }
        if (handler?.UserStatus === "admin") {
            console.log("is admin")
            const comment = await CommentController.getComment(req, res)
            if(!comment) {
                return
            }
            return res.status(200).send(comment)
        } else {
            console.log("not admin")
            return res.status(403).send({error:"Access denied!"})
        }
    },

    async modifyByID(req: express.Request, res: express.Response) {
        if (!res.locals.userId) {
            console.log("no userid")
            return res.status(403).send({error:"Access Denied"})
        }
        // Must be comment creator
        const handler = await db.users.findByPk(res.locals.userId)
        if (!handler) {
            console.log("no handler")
            return res.status(403).send({error:"Access denied!"})
        }

        const commentToBeModified = await CommentController.getComment(req, res)
        if (!commentToBeModified) {
            return res.status(404).send({error: `Content with this ID is not found. ${req.params.id}`})
        }



        if (handler?.id !== commentToBeModified.UserID) {
            return res.status(403).send({error: "Access Denied"})
        }

        const requiredFields = ['Comment']
        const missingFields = requiredFields.filter(field => !req.body[field]);
        if (missingFields.length > 0) {
            return res.status(400).send({
                error:"Comment field can not be empty",
                missing: missingFields
            })
        }

        const modifiedComment = {
            id: commentToBeModified.id,
            UserID: commentToBeModified.UserID,
            ContentID: commentToBeModified.ContentID,
            Comment: req.body.Comment,
                        
            updatedAt: new Date()
        }

        await db.comments.update(modifiedComment, {where: {id: req.params.id}})

         return res.location(`${Utilities.getBaseURL(req)}/comments/${commentToBeModified}`)
        .status(201)
        .send(modifiedComment)
    },    

    async deleteById(req: express.Request, res: express.Response) {
        if (!res.locals.userId) {
            console.log("no userid")
            return res.status(403).send({error:"Access Denied"})
        }
        // Must be admin or comment owner
        const handler = await db.users.findByPk(res.locals.userId)
        if (!handler) {
            console.log("no handler")
            return res.status(403).send({error:"Access denied!"})
        }
        const commentToBeDeleted = await CommentController.getComment(req, res)
        if (!commentToBeDeleted) {
            return;
        }
        if (handler?.UserStatus !== "admin") {
            if (handler.id !== commentToBeDeleted?.UserID) {
                return res.status(403).send({error: "Access Denied"})
            }            
        }

        
        await commentToBeDeleted.destroy();
        return res.status(204).send({error: `No content`})
    },

    async getComment(req: express.Request, res: express.Response) {
        let commentID: string = req.params.id as string
        const comment = await db.comments.findByPk(commentID)
        if(!comment) {
            res.status(404).send({
                error: `Comment with this ID does not exist: ${commentID}`
            })
            return null
        }
        return comment
    }
    
}

export default CommentController
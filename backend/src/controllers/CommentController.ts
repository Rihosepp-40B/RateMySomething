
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

    
}

export default CommentController
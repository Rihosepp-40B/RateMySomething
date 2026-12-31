import * as express from "express"
import {db} from "../db.ts"
import {v7 as uuidv7} from "uuid"
import Utilities from "./Utilities.ts"

const TimestampController = {
    async createRecord(userId: string, contentId: string) {
        const checkUserId = await db.users.findByPk(userId)
        const checkContentId = await db.contents.findByPk(contentId)
        if (!checkUserId || !checkContentId) {
            return "conflict";
        }
        const existingTimestamp = await db.timestamps.findOne({
            where: {
                UserID: userId,
                ContentID: contentId
            }
        });

        if (existingTimestamp) {
            return "exists";
        }

        return await db.timestamps.create({
            id: uuidv7(),
            UserID: userId,
            ContentID: contentId,
        });
    },

    async create(req: express.Request, res: express.Response) {
        //Must be registered user
        if(!res.locals.userId) {
            return res.status(403).send({error:"Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (!handler) {
            return res.status(403).send({error: "Access Denied, please login!"})
        }        

        const createdTimestamp = await TimestampController.createRecord(
            res.locals.userId,
            req.body.ContentID
        );

        if(createdTimestamp === "exists") {
            return res.status(409).send({ error: "You have already rated this content today!" });
        } else if (createdTimestamp === "conflict") {
            return res.status(404).send({ error: "ContentID or UserID not found!"
        })};

        return res.location(`${Utilities.getBaseURL(req)}/timestamps/${createdTimestamp.id}`)
        .send({"OK":"OK"})
        .status(201);
    },

    async getall(req: express.Request, res: express.Response) {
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
                const timestamps = await db.timestamps.findAll();
                return res.status(200).send(
                    timestamps.map(
                        ({id, UserID, ContentID, createdAt, expiresAt}) =>
                            {return {id, UserID, ContentID, createdAt, expiresAt}} 
                    )
                )
            } else {
                console.log("not admin")
                return res.status(403).send({error:"Access denied!"})
            }
        },
}

export default TimestampController
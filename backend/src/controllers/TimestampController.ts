import * as express from "express"
import {db} from "../db.ts"
import {v7 as uuidv7} from "uuid"
import Utilities from "./Utilities.ts"

const TimestampController = {
    async create(req: express.Request, res: express.Response) {
        //Must be registered user
        if(!res.locals.userId) {
            return res.status(403).send({error:"Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (!handler) {
            return res.status(403).send({error: "Access Denied, please login!"})
        }

        const existingTimestamp = await db.timestamps.findOne({
            where: {
                UserID: res.locals.userId,
                ContentID: req.body.ContentID
            }
        });

        if (existingTimestamp) {
            return res.status(409).send({error: "You have already rated this content today!"})
        }

        const newTimestamp = {
            id: uuidv7(),
            UserID: res.locals.userId,
            ContentID: req.body.ContentID
        }

        const createdTimestamp = await db.timestamps.create(newTimestamp)

        return res.location(`${Utilities.getBaseURL(req)}/timestamps/${createdTimestamp.id}`)
        .send({"OK":"OK"})
        .status(201);
    },
}

export default TimestampController
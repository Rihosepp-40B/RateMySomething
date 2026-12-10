import * as express from "express"
import {v7 as uuidv7} from "uuid"
import {db} from "../db.ts"
import Utilities from "./Utilities.ts"

const ReportController = {
    async create(req: express.Request, res: express.Response) {
        //Must be registered user
        if(!res.locals.userId) {
            return res.status(403).send({error:"Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (!handler) {
            return res.status(403).send({error: "Access Denied, please login!"})
        }

        // Check content
        const requiredFields = ['Description']
        const missingFields = requiredFields.filter(field => !req.body[field]);
        if (missingFields.length > 0) {
            return res.status(400).send({
                error: "Missing prameters, please review data",
                missing: missingFields
            })
        }
        
        const newReport = {
            id: uuidv7(),
            UserID: res.locals.userId,
            ContentID: req.body.ContentID,
            CommentID: req.body.CommentID,
            Description: req.body.Description,
            ReportStatus: "pending",
            createdAt: new Date(),
            updatedAt: new Date()
        }

        const createdReport = await db.report.create(newReport)

        return res.location(`${Utilities.getBaseURL(req)}/reports/${createdReport.id}`)
        .send({"OK":"OK"})
        .status(201);
    },
}

export default ReportController
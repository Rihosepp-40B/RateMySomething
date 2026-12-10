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

        const createdReport = await db.reports.create(newReport)

        return res.location(`${Utilities.getBaseURL(req)}/reports/${createdReport.id}`)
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
            const reports = await db.reports.findAll();
            return res.status(200).send(
                reports.map(
                    ({id, Description, ReportStatus}) =>
                        {return {id, Description, ReportStatus}} 
                )
            )
        } else {
            console.log("not admin")
            return res.status(403).send({error:"Access denied!"})
        }
    },
}

export default ReportController
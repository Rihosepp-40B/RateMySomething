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

        if (req.body?.ContentID) {
            console.log("siin")
            const checkContentId = await db.contents.findByPk(req.body.ContentID)
            if (req.body?.ContentID && !checkContentId) {
                return res.status(404).send({
                    error: `ContentID not found`
                })
            }
        }

        if (req.body?.CommentID) {
            const checkCommentId = await db.contents.findByPk(req.body.CommentID)
            if (req.body?.CommentID && !checkCommentId) {
                return res.status(404).send({
                    error: `CommentID not found`
                })
            }
        }
        
        const newReport = {
            id: uuidv7(),
            UserID: res.locals.userId,
            ContentID: req.body.ContentID || null,
            CommentID: req.body.CommentID || null,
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
            const report = await ReportController.getReport(req, res)
            if(!report) {
                return
            }
            return res.status(200).send(report)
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
        // Must be admin
        const handler = await db.users.findByPk(res.locals.userId)
        if (!handler) {
            console.log("no handler")
            return res.status(403).send({error:"Access denied!"})
        }
        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error: "Access Denied"})
        }

        const requiredFields = ['ReportStatus']
        const missingFields = requiredFields.filter(field => !req.body[field]);
        if (missingFields.length > 0) {
            return res.status(400).send({
                error:"Missing parameters, recheck input data",
                missing: missingFields
            })
        }

        const reportToBeModified = await ReportController.getReport(req, res)
        if (!reportToBeModified) {
            return res.status(404).send({error: `Content with this ID is not found. ${req.params.id}`})
        }

        const modifiedReport = {
            id: reportToBeModified.id,
            UserID: reportToBeModified.UserID,
            ContentID: reportToBeModified.ContentID,
            CommentID: reportToBeModified.CommentID,
            Description: reportToBeModified.Description,
            ReportStatus: req.body.ReportStatus || reportToBeModified.ReportStatus,
            updatedAt: new Date()
        }

        await db.reports.update(modifiedReport, {where: {id: req.params.id}})

         return res.location(`${Utilities.getBaseURL(req)}/reports/${reportToBeModified}`)
        .status(201)
        .send(modifiedReport)
    },

    async deleteById(req: express.Request, res: express.Response) {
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
        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error: "Access Denied"})
        }

        const reportToBeDeleted = await ReportController.getReport(req, res)
        if (!reportToBeDeleted) {
            return;
        }
        await reportToBeDeleted.destroy();
        return res.status(204).send({error: `No content`})
    },

    async getReport(req: express.Request, res: express.Response) {
        let reportID: string = req.params.id as string
        const report = await db.reports.findByPk(reportID)
        if(!report) {
            res.status(404).send({
                error: `Report with this ID does not exist: ${reportID}`
            })
            return null
        }
        return report
    },
}

export default ReportController
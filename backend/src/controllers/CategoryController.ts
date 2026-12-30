import * as express from "express"
import {db} from "../db.ts"
import Utilities from "./Utilities.ts"
import {v7 as uuidv7} from "uuid"

const CategoryController = {
    async create(req: express.Request, res: express.Response) {
        //Must be admin
        const handler = await db.users.findByPk(res.locals.userId)
        if (!handler) {
            console.log("no handler")
            return res.status(403).send({error:"Access denied!"})
        }
        if (handler.UserStatus !== "admin") {
            console.log("not admin")
            return res.status(403).send({error:"Access denied!"})
        }
        
        //Check category
        const requiredFields = ['Title']
        const missingFields = requiredFields.filter(
            field => !req.body[field]);

        if (missingFields.length > 0) {
            return res.status(400).send({
                error: "Missing parameters, please review data",
                missing: missingFields
            })
        }

        //Create category
        const newCategory = {
            id: uuidv7(),
            Title: req.body.Title,
            Description: req.body.Description,
        }

        const createdCategory = await db.categories.create(newCategory)

        return res
            .status(201)
            .location(`${Utilities.getBaseURL(req)}/category/${createdCategory.id}`)
            .send({"OK":"OK"});
    },

}

export default CategoryController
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

    async getAll(req: express.Request, res: express.Response) {  
        const categories = await db.categories.findAll();
        return res.status(200).send(
            categories.map(
                ({id, Title, Description}) =>
                    {return {id, Title, Description}} 
            ))
                
    },

    async getById(req: express.Request, res: express.Response) {
        const category = await CategoryController.getCategory(req, res)
        if(!category) {
            return
        }
        return res
            .status(200)
            .send(category)
    },

    async modifyByID(req: express.Request, res: express.Response) {
        // Must be admin
        const handler = await db.users.findByPk(res.locals.userId)

        if (!handler) {
            console.log("no handler")
            return res.status(403).send({error: "Access denied!"})
        }

        if (handler.UserStatus !== "admin") {
            console.log("not admin")
            return res.status(403).send({error: "Access denied!"})
        }

        // Check required fields
        const requiredFields = ['Title']
        const missingFields = requiredFields.filter(field => !req.body[field]);

        if (missingFields.length > 0) {
            return res.status(400).send({
                error: "Missing parameters, recheck input data",
                missing: missingFields
            })
        }

        // Check if category exists
        const categoryToBeModified = await CategoryController.getCategory(req, res)

        if (!categoryToBeModified) {
            return;
        }

        // Modify category
        const modifiedCategory = {
            Title: req.body.Title,
            Description: req.body.Description ?? null,
        }

        await categoryToBeModified.update(modifiedCategory)

        return res
            .status(200)
            .send(categoryToBeModified)
    },


    async deleteById(req: express.Request, res: express.Response) {
        const handler = await db.users.findByPk(res.locals.userId)
        if (!handler) {
            console.log("no handler")
            return res.status(403).send({error:"Access denied!"})
        }
        if (handler.UserStatus !== "admin") {
            console.log("not admin")
            return res.status(403).send({error:"Access denied!"})
        }

        const categoryToBeDeleted = await CategoryController.getCategory(req, res)
        if (!categoryToBeDeleted) {
            return;
        }
        await categoryToBeDeleted.destroy();
        return res.status(204).send()
    },

    async getCategory(req: express.Request, res: express.Response) {
        const id = req.params.id

            if (typeof id !== "string") {
                res.status(400).send({
                    error: "Invalid category ID!"
                })
                return
            }

        const category = await db.categories.findByPk(id)

        if (!category) {
            res.status(404).send({
                error: "Category not found!"
            })
            return
        }

        return category
        },

}

export default CategoryController
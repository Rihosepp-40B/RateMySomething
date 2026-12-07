import * as express from "express"
import {db} from "../db.ts"
import Utilities from "./Utilities.ts"
import {v7 as uuidv7} from "uuid"
import {User} from "../models/User.ts"
import { get } from "http"
import { error } from "console"

const UserController = {
    async create(req: express.Request, res: express.Response) {
        const requiredFields = ['UserName', 'EmailAddress', 'Password', 'PasswordConfirmation']
        const missingFields = requiredFields.filter(field => !req.body[field]);
        if (missingFields.length > 0) {
            return res.status(400)
            .send(
                {
                    error: "Missing parameters, please review data",
                    missing: missingFields
                }
            )
        }
        if (req.body.Password !== req.body.PasswordConfirmation) {
            return res.status(400)
            .send({
                error: "Passwords do not match!"
            })
        }
        const passwordHASH = await Utilities.gimmePassword(req.body.Password)

        const result = await db.users.create({
            id: uuidv7(),
            UserName: req.body.UserName,
            EmailAddress: req.body.EmailAddress,
            UserStatus: "unverified",
            PasswordHASH: passwordHASH
        })

        return res.location(`${Utilities.getBaseURL(req)}/users/${result.id}`).sendStatus(201)
    },
    async getall(req: express.Request, res: express.Response) {
        if (!res.locals.userId) {
            console.log("no userid")
            return res.status(403).send({error:"Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)
        if (!handler) {
            console.log("no handler")
            return res.status(403).send({error:"Access denied!"})
        }
        if (handler?.UserStatus === "admin") {
            console.log("is admin")
            const users = await db.users.findAll();
            return res.status(200).send(
                users.map(
                    ({id, UserName, UserStatus, EmailAddress}) =>
                        {return {id, UserName, UserStatus, EmailAddress}} 
                )
            )
        }
        else //kui on tavakasutaja
        {console.log("is account")
            const users = [handler]
            return res.status(200).send(
            users.map(
                ({id, UserName, UserStatus, EmailAddress}) =>
                {return {id, UserName, UserStatus, EmailAddress}}
            )
        )
        }
        console.log("no nothing returned at all")

    },
    async getById(req: express.Request, res: express.Response) {
        //kas on küpsis olemas
        if (!res.locals.userId) {
            return res.status(403).send({error:"Access Denied"})
            console.log("--- nocookie")
        }
        //Kes teeb päringu
        const handler = await db.users.findByPk(res.locals.userId)
        if (handler?.UserStatus !== "admin" || !handler) {
            return res.status(403).send({error:"AccessDenied"})
        }
        //tavakaustaja
        if (handler?.UserStatus !== "admin") {
            const user = await db.users.findByPk(res.locals.userId)
            return res.status(200).send(user)
        }
        else // kui on admin või muu roll mitte user
        {
            const user = await UserController.getUser(req, res)
            if(!user) {
                return
            }
            return res.status(200).send(user)
        }        
    },

    async getUser (req: express.Request, res: express.Response) {
        let userID: string = req.params.id as string
        const user = await db.users.findByPk(userID)
        if (!user) {
            res.status(404).send({
                error: `user with this id does not exist: ${userID}`
            })
            return null
        }
        return user
    }


}

export default UserController
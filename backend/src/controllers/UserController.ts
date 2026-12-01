import * as express from "express"
import {db} from "../db.ts"
import Utilities from "./Utilities.ts"
import {v7 as uuidv7} from "uuid"
import {User} from "../models/User.ts"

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
    }
}

export default UserController
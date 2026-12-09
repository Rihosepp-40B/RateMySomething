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
            console.log("is admin")
        }
        else //kui on tavakasutaja
        {
            console.log("is account")
            const users = [handler]
            return res.status(200).send(
            users.map(
                ({id, UserName, UserStatus, EmailAddress}) =>
                    {return {id, UserName, UserStatus, EmailAddress}}
                ))
        }

    },
    async getById(req: express.Request, res: express.Response) {
        //kas on küpsis olemas
        if (!res.locals.userId) {
            return res.status(403).send({error:"Access Denied"}),
            console.log("--- nocookie")
        }
        //Kes teeb päringu
        const handler = await db.users.findByPk(res.locals.userId)
        if (handler?.UserStatus !== "admin" || !handler) {
            return res.status(403).send({error:"Access Denied"}),
            console.log("--- nohandler")
        }
        
        const user = await UserController.getUser(req, res)
        if(!user) {
            return
        }
        return res.status(200).send(user)

        // TODO: make it so user can only request their own id, with any id.
        // //tavakasutaja
        // if (handler?.UserStatus !== "admin") {
        //     const user = await db.users.findByPk(res.locals.userId)
        //     return res.status(200).send(user)
        //     console.log("--- notadmin")
        // }
        // else //kui on admin või muu roll mitte user
        //     console.log("--- isuser")
        //     {
        //     const user = await UsersController.getUser(req, res)
        //     if(!user) {
        //         return
        //     }
        //     return res.status(200).send(user)
        // }  
    },

    async modifyByID(req: express.Request, res: express.Response) {
        // kas küpsis on
        if(req.params.id !== res.locals.userId) {
            return res.status(403).send({error:"Access Denied"}),
            console.log("--- nocookie")
        }
        const handler = await db.users.findByPk(res.locals.userId)
        const requiredFields = ['UserName', 'EmailAddress', "Password", "PasswordConfirmation"]
        const missingFields = requiredFields.filter(field => !req.body[field])

        if (missingFields.length > 0) {
            return res.status(400).send({
                error:"Missing parameters, recheck input infot",
                missing: missingFields
            })
        }

        if (!req.params.id) {
            return res.status(400).send({error:"No id provided."})
        }

        let userToBeModified
        if (handler?.UserStatus === "admin") {
            userToBeModified = await UserController.getUser(req, res) as User
        }
        else {
            userToBeModified = await db.users.findByPk(res.locals.userId)
        }

        if(!req.body) {
            return res.status(400).send({error:"No data supplied, user data left unchanged."})
        }

        const modifiedUser = {
            UserName: req.body.UserName || userToBeModified!.UserName,
            PasswordHASH: userToBeModified!.PasswordHASH,
            EmailAddress: req.body.EmailAddress || userToBeModified!.EmailAddress,
            SignUpDate: userToBeModified!.SignupDate,
            UserStatus: userToBeModified!.UserStatus,
            UserCollectionID: req.body.UserCollectionID || userToBeModified!.UserCollectionID,
            UserCommentsIDs: req.body.UserCommentsIDs || userToBeModified!.UserCommentsIDs,
            ReviewListID: req.body.ReviewListID || userToBeModified!.ReviewListID,
            updatedAt: new Date()
        }

        if ((req.body.Password && handler?.UserStatus !== "admin") || req.params.id === res.locals.userId) {
            if (req.body.Password !== req.body.PasswordConfirmation) {
                return res.status(400).send({error:"Passwords do not match, please retype"})
            }
            else {
                if(!req.body.Password) {
                    modifiedUser.PasswordHASH = userToBeModified?.PasswordHASH as string
                }
                const newHASH = await Utilities.gimmePassword(req.body.Password)
                modifiedUser.PasswordHASH = newHASH
            }
        } else {
             return res.status(403).send({error:"Admin cannot modify a users password"})
        }

        await db.users.update(modifiedUser, {
            where: {
                id: req.params.id
            }
        })
        return res.location(`${Utilities.getBaseURL(req)}/users/${userToBeModified}`)
        .status(201).send(modifiedUser)
    },

    async deleteById(req: express.Request, res: express.Response) {
        if (!res.locals.userId) {
            return res.status(403).send({error:"Access Denied"})
        }
        const handler = await db.users.findByPk(res.locals.userId)

        if (handler?.UserStatus !== "admin") {
            return res.status(403).send({error:"Access Denied, Credentials insufficient"})
        }
        const userToBeDeleted = await UserController.getUser(req, res)
        if(!userToBeDeleted) {
            return
        }
        if(userToBeDeleted.id === res.locals.userId) {
            return res.status(403).send({error:"Cannot delete yourself"})
        }
        else {
            await userToBeDeleted.destroy();
            return res.status(204).send({error:"No Content"})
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
    },
    
}

export default UserController
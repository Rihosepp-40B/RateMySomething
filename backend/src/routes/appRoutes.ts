import express from "express"
import authRoutes from "./authRoutes.ts"
import usersRoutes from "./userRoutes.ts"

export default (app: express.Application): void => {
    app.use(
        (req, res, next) => {next();}
    )
    //autoriseerimise routid asuvad siin
    app.use("/authentication", (req, res, next) => {next();}, authRoutes);

    app.use("/users", (req, res, next) => {next()}, usersRoutes)
}
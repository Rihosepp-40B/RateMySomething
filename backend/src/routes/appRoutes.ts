import express from "express"
import authRoutes from "./authRoutes.ts"

export default (app: express.Application): void => {
    app.use(
        (req, res, next) => {next();}
    )
    //autoriseerimise routid asuvad siin
    app.use("/authentication", (req, res, next) => {next();}, authRoutes);
}
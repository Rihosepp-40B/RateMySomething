import express from "express"
import authRoutes from "./authRoutes.ts"
import usersRoutes from "./userRoutes.ts"
import contentRoutes from "./contentRoutes.ts"
import reportRoutes from "./reportRoutes.ts"
import commentRoutes from "./commentRoutes.ts"
import timestampRoutes from "./timestampRoutes.ts"
import categoryRoutes from "./categoryRoutes.ts"

export default (app: express.Application): void => {
    app.use(
        (req, res, next) => {next();}
    )
    //autoriseerimise routid asuvad siin
    app.use("/authentication", (req, res, next) => {next();}, authRoutes);

    app.use("/users", (req, res, next) => {next()}, usersRoutes)

    app.use("/contents", (req, res, next) => {next()}, contentRoutes)

    app.use("/reports", (req, res, next) => {next()}, reportRoutes)

    app.use("/comments", (req, res, next) => {next()}, commentRoutes)

    app.use("/timestamps", (req, res, next) => {next()}, timestampRoutes)

    app.use("/category", (req, res, next) => {next()}, categoryRoutes)
}
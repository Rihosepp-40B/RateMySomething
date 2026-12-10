import express from "express"
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import jwtAuth from "../controllers/middleware/jwtAuth.ts"
import ReportController from "../controllers/ReportController.ts"

const router = express.Router();

// router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, ReportController.create)
// router.get("/", (req, res, next) => {next()}, ReportController.getall)
// router.get("/:id", ReportController.getById)
// router.put("/:id", jwtAuth, ReportController.modifyByID)
// router.delete("/:id",jwtAuth, ReportController.deleteById)

export default router
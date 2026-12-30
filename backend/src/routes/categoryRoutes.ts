import express from "express"
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import jwtAuth from "../controllers/middleware/jwtAuth.ts"
import CategoryController from "../controllers/CategoryController.ts"

const router = express.Router();

router.post("/", jwtAuth, checkRequestBody, CategoryController.create)
//router.get("/", (req, res, next) => {next()}, CategoryController.getAll)
//router.get("/:id", CategoryController.getById)
//router.put("/:id", jwtAuth, checkRequestBody, CategoryController.modifyByID)
//router.delete("/:id",jwtAuth, CategoryController.deleteById)

export default router
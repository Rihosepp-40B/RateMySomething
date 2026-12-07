import express from "express"
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import jwtAuth from "../controllers/middleware/jwtAuth.ts"
import ContentController from "../controllers/ContentController.ts"

const router = express.Router();

router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, ContentController.create)
router.get("/", (req, res, next) => {next()}, checkRequestBody, ContentController.getall)
// router.get("/:id", ContentController.getById)
// router.put("/:id", ContentController.modifyByID)
// router.delete("/:id",jwtAuth, ContentController.deleteById)

export default router
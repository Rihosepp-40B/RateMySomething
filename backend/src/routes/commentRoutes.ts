import express from "express"
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import jwtAuth from "../controllers/middleware/jwtAuth.ts"
import CommentController from "../controllers/CommentController.ts"

const router = express.Router();

// router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, CommentController.create)
// router.get("/", (req, res, next) => {next()}, CommentController.getall)
// router.get("/:id", CommentController.getById)
// router.put("/:id", jwtAuth, CommentController.modifyByID)
// router.delete("/:id",jwtAuth, CommentController.deleteById)

export default router
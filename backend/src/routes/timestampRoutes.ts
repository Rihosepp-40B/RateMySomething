import express from "express"
import jwtAuth from "../controllers/middleware/jwtAuth.ts"
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import TimestampController from "../controllers/TimestampController.ts"

const router = express.Router();

router.post("/", (req, res, next) => {next()}, jwtAuth, checkRequestBody, TimestampController.create)
router.get("/", jwtAuth, TimestampController.getall)
router.put("/:id", jwtAuth, TimestampController.modifyByID)
router.delete("/:id",jwtAuth, TimestampController.deleteById)

export default router
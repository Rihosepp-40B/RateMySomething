import express from "express"
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import jwtAuth from "../controllers/middleware/checkRequestBody.ts"
import UserController from "../controllers/UserController.ts"

const router = express.Router();

router.post("/", checkRequestBody, UserController.create)
//get all
//get one
//Update
//delete

export default router
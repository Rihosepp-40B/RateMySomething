import express from "express"
import checkRequestBody from "../controllers/middleware/checkRequestBody.ts"
import jwtAuth from "../controllers/middleware/jwtAuth.ts"
import UserController from "../controllers/UserController.ts"

const router = express.Router();

router.post("/", checkRequestBody, UserController.create)
router.get("/", jwtAuth, UserController.getall)
router.get("/", (req, res) => res.send("ROUTE WORKS"));
router.get("/:id", UserController.getById)
//get one
//Update
//delete

export default router
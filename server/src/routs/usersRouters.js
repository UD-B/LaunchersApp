import { Router } from "express";
import { createUserController, deleteUserByIdcontroller, editUserController } from "../controllers/usersC.js";
import { doesUserExist, wasBodyRecieved, wasFieldAndNewValueRecieved, wasLoginInfoRecieved } from "../middlewares/usersM.js";

const router = Router()

router.post("/register/create", wasBodyRecieved, createUserController)
router.put("/register/update/:id",  wasFieldAndNewValueRecieved, editUserController)
router.delete("/register/delete/:id", doesUserExist, deleteUserByIdcontroller)
// router.post("/login", wasLoginInfoRecieved, checkToken, checkIfAdmin, loginController)
// router.get("/getUser", )

export default router
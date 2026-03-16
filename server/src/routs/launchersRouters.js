import { Router } from "express";
import { addLauncherController, deleteLauncherByIdController, getAllLaunchersController, getLauncherByIdController } from "../controllers/launchersC.js";
import { wasBodyRecieved, wasParamRecieved } from "../middlewares/launchersM.js";

const router = Router()

router.get("/", getAllLaunchersController)
router.get("/:id", wasParamRecieved, getLauncherByIdController)
router.post("/", wasBodyRecieved, addLauncherController)
router.delete("/:id", wasParamRecieved, deleteLauncherByIdController)

export default router
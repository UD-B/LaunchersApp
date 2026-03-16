import { Router } from "express";

const router = Router()

router.get("/", getAllLaunchersController)
router.get("/id", getLauncherByIdController)
router.post("/", addLauncherController)
router.delete("/:id", deleteLauncherByIdController)

export default router
import { addLauncherService, deleteLauncherByIdService, getAllLaunchersService, getLauncherByIdService } from "../services/launchersS.js"

export async function getAllLaunchersController(req, res) {
    try {
        const launchers = await getAllLaunchersService()
        res.send({ launchers })
    } catch (error) {
        console.log(error)
        res.status(400).send(error)
    }
}

export async function getLauncherByIdController(req, res) {
    try {
        const id = req.params.id
        const launcher = await getLauncherByIdService(id)
        if (launcher == false)
            return res.status(400).send("no launcher with that id")
        res.send(launcher)
    } catch (error) {
        console.log(error)
        res.status(400).send(error)
    }
}

export async function addLauncherController(req, res) {
    try {
        const { name, rocketType, latitude, longitude, city } = req.body
        const addLauncher = await addLauncherService({ name, rocketType, latitude: Number(latitude), longitude: Number(longitude), city })
        res.send({ "added launcher": addLauncher })
    } catch (error) {
        console.log(error)
        res.status(400).send(error)
    }

}

export async function deleteLauncherByIdController(req, res) {
    try {
        const id = req.params.id
        const deleteLauncher = await deleteLauncherByIdService(id)
        res.send({ "deleted launcher": deleteLauncher })
    } catch (error) {
        console.log(error)
        res.status(400).send(error)
    }

}
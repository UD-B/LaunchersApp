import { addLauncherDal, getAllLaunchersDal, getLauncherByIdDal, deleteLauncherByIdDal } from "../dal/launchersD.js"

export async function getAllLaunchersService() {
    const allLaunchers = await getAllLaunchersDal()
    return allLaunchers
}

export async function getLauncherByIdService(id) {
    const oneLauncher = await getLauncherByIdDal(id)
    return oneLauncher
}

export async function addLauncherService(launcher) {
    const addLauncher = await addLauncherDal(launcher)
    return addLauncher
}

export async function deleteLauncherByIdService(id) {
    const addLauncher = await deleteLauncherByIdDal(id)
    return addLauncher
}
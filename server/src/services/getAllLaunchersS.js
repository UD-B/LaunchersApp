export async function getAllLaunchersService() {
    const allLaunchers = await getAllLaunchersDal()
    return allLaunchers
}
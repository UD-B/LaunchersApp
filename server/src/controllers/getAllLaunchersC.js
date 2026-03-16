export async function getAllLaunchersController(req, res) {
    try {
        const launchers = await getAllLaunchersService()
        res.send({launchers})
    } catch (error) {
        console.log(error)
        res.status(400).send(error)
    }
}
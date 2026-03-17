import { createUserDal, deleteUserByIdDal, editUserDal } from "../dal/usersD.js"

export async function createUserController(req, res) {
    try {
        const { username, password, email, user_type, last_login } = req.body
        const createdUser = await createUserDal({ username, password, email, user_type, last_login })
        if (createdUser.userTypeExists)
            return res.status(400).send("user type is already taken try another")
        return res.send(createdUser)
    } catch (error) {
        console.log(error);
        res.status(400).send(error)
    }
}

export async function editUserController(req, res) {

    try {
        const id = req.params.id
        const { field, newValue } = req.body
        const updatedUser = await editUserDal(field, newValue, id)
        if (updatedUser.error) {
            return res.status(400).send(updatedUser.error.message)
        }
        return res.send({ "updatedUser": true })
    } catch (error) {
        console.log(error);
        res.status(400).send(error)
    }
}

export async function deleteUserByIdcontroller(req, res) {
    try {
        const id = req.params.id
        const deletedUser = await deleteUserByIdDal(id)
        if (deletedUser.error) {
            return res.status(400).send(deletedUser.error.message)
        }
        return res.send({ "deletedUser": true })
    } catch (error) {
        console.log(error);
        res.status(400).send(error)
    }
}

// export async function 
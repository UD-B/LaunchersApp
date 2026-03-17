import { checkIfUserExistsById } from "../dal/usersD.js"

export function wasBodyRecieved(req, res, next) {

    const body = req.body
    if (!body)
        return res.status(400).send("missing body")

    const { username, password, email, user_type, last_login } = req.body
    if (!username || !password || !email || !user_type || !last_login)
        return res.status(400).send("missing some or all required fields")

    next()
}


export async function doesUserExist(req, res, next) {

    try {

        const id = req.params.id
        if (!id)
            return res.status(400).send("missing params")

        const user = await checkIfUserExistsById(id)
        if (!user.userExists)
            return res.status(400).send("no user with that id")

        next()

    } catch (error) {
        console.log(error)
        res.status(400).send(error)
    }
}


export function wasFieldAndNewValueRecieved(req, res, next) {

    const body = req.body
    if (!body)
        return res.status(400).send("missing body")

    const { field, newValue } = body
    if (!field || !newValue)
        return res.status(400).send("missing field for change or newValue or both")

    next()
}

export function wasLoginInfoRecieved(req, res, next) {
    const body = req.body
    if (!body)
        return res.status(400).send("missing body")

    const { username, password } = body
    if (!username || !password)
        return res.status(400).send("missing username or password or both")

    next()
}
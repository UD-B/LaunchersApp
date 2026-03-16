export function wasParamRecieved(req, res, next) {
    const { id } = req.params
    if (!id)
        return res.status(400).send("missing query param")
    next()
}

export function wasBodyRecieved(req, res, next) {
    const body = req.body
    if (!body)
        return res.status(400).send("missing body")
    const {name, rocketType, latitude, longitude, city} = body
    if (!name || !rocketType || !latitude || !longitude || !city)
        return res.status(400).send("missing some or all of the required fields")
    if(typeof(longitude) !== 'number' || typeof(latitude) !== 'number')
        return res.status(400).send("latitude and longitude must be numbers")
    next()
}
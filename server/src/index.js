import express from 'express'
import cors from 'cors'
import launchersRouter from './routs/launchersRouters.js'
import usersRouter from './routs/usersRouters.js'

const app = express()
const port = 2077
app.use(express.json())
app.use(cors())

app.use("/api/launchers", launchersRouter)
app.use("/api/auth", usersRouter)

app.listen(port, ()=>{
    console.log(`server is running on port http://localhost:${port}`)
})
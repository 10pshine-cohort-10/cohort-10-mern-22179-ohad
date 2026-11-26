import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"

const app = express()

//configureing app

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials : true
}))
app.use(express.json({limit : "16kb"})) //server json mai data accept krega ab
app.use(express.urlencoded({extended :true , limit : "16kb"}))
app.use(express.static("public"))
app.use(cookieParser())

export default app;
import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import 'dotenv/config';
import pinoHttp from "pino-http"
import logger from "./config/logger.js";
import errorHandler from "./middlewares/errorHandler.js";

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

app.use(pinoHttp({ logger }));
app.use(errorHandler)

import userRouter from "./routes/user.routes.js"
import noteRouter from "./routes/note.routes.js"

app.use("/api/v1/users", userRouter)
app.use("/api/v1/notes", noteRouter)
app.use(errorHandler)

export default app;
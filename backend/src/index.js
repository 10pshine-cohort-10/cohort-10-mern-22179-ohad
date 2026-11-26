import app from "./app.js";
import connectDB from "./db/index.js";
import 'dotenv/config'

const port = process.env.PORT || 3000

connectDB()
    .then(() => {
        app.listen(port, () => {
            console.log(`app is listening at port ${port}`)
        })
    })
    .catch((err) => {
        console.log("MongoDB connection failed !!", err)
    })
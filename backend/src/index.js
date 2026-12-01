import app from "./app.js";
import connectDB from "./db/index.js";
import 'dotenv/config'

const port = process.env.PORT || 3000;

connectDB()
    .then(() => {
        const server = app.listen(port, () => {
            console.log(`App is listening at port ${port}`);
        });

        server.on("error", (err) => {
            console.error("Server failed to start:", err.message);
            process.exit(1);
        });
    })
    .catch((err) => {
        console.error("MongoDB connection failed:", err);
        process.exit(1);
    });
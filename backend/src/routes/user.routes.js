import { Router } from "express";
import upload from "../middlewares/fileUpload.js";
const router = Router();

router.route("/register").post(
    upload.single("avatar")
    ,registerUser
)

export default router;
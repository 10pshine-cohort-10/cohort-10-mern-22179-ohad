import { Router } from "express";
import { upload } from "../middlewares/multer.middleware.js";
import { registerUser, loginUser, logoutUser, getUser } from "../controllers/user.controller.js";
import jwtVerify from "../middlewares/auth.middleware.js";
const router = Router();

router.route("/register").post(
    upload.single("avatar")
    , registerUser
)
router.route("/login").post(loginUser)
router.route("/logout").post(jwtVerify, logoutUser)
router.route("/me").get(jwtVerify, getUser)

export default router;
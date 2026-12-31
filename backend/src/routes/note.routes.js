import { Router } from "express";
import jwtVerify from "../middlewares/auth.middleware.js";
import { createNote, deleteNote, getUserActiveNotes, getUserArchivedNotes, toggleArchive, updateNote } from "../controllers/note.controller.js";

const router = Router();

router.route("/create-note").post(
    jwtVerify,
    createNote
)
router.route("/").get(
    jwtVerify,
    getUserActiveNotes
)
router.route("/archived").get(
    jwtVerify,
    getUserArchivedNotes
)
router.route("/:noteId").delete(
    jwtVerify,
    deleteNote
)
router.route("/:noteId/toggle-archive").patch(
    jwtVerify,
    toggleArchive
)
router.route("/:noteId").patch(
    jwtVerify,
    updateNote
)

export default router;
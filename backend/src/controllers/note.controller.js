import { Note } from "../models/note.model.js"
import asyncHandler from "../utils/asyncHandler.js"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import mongoose from "mongoose"

const createNote = asyncHandler(async (req, res) => {
    const { content } = req.body

    if (typeof content !== "string" || !content.trim()) {
        throw new ApiError(400, "Note content is required.")
    }

    const note = await Note.create({
        content: content.trim(),
        owner: req.user.id
    })

    if (!note) {
        throw new ApiError(
            500,
            "Error while saving note."
        )
    }

    return res.status(201)
        .json(
            new ApiResponse(201, note, "Note created successfully.")
        )
})

const deleteNote = asyncHandler(async (req, res) => {

    const { noteId } = req.params

    if (!mongoose.isValidObjectId(noteId)) {
        throw new ApiError(400, "Invalid note id.")
    }

    const note = await Note.findOneAndDelete({
        _id: noteId,
        owner: req.user._id
    })

    if (!note) {
        throw new ApiError(
            401,
            "Unauthorized access."
        )
    }

    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                {},
                "Note is deleted Successfully."
            )
        )


})

const getUserActiveNotes = asyncHandler(async (req, res) => {

    const notes = await Note.find({
        owner: req.user._id,
        isArchived: false
    })

    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                notes,
                "User active notes fetched successfully."
            )
        )

})

const getUserArchivedNotes = asyncHandler(async (req, res) => {

    const notes = await Note.find({
        owner: req.user._id,
        isArchived: true
    })

    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                notes,
                "User archived notes fetched successfully."
            )
        )

})

const toggleArchive = asyncHandler(async (req, res) => {

    const { noteId } = req.params

    if (!mongoose.isValidObjectId(noteId)) {
        throw new ApiError(400, "Invalid note id.")
    }

    const note = await Note.findOne({
        _id: noteId,
        owner: req.user._id
    })

    if (!note) {
        throw new ApiError(401, "Note not found.")
    }

    note.isArchived = !note.isArchived
    await note.save()

    return res
        .status(200)
        .json(
            new ApiResponse(
                200,
                note,
                "Archived button is toggled."
            )
        )


})

const updateNote = asyncHandler(async (req, res) => {

    const { noteId } = req.params

    if (!mongoose.isValidObjectId(noteId)) {
        throw new ApiError(400, "Invalid note id.")
    }

    const { content } = req.body

    if (typeof content !== "string" || !content.trim()) {
        throw new ApiError(400, "Note content is required.")
    }

    const note = await Note.findOneAndUpdate(
        {
            _id: noteId,
            owner: req.user._id
        },
        {
            $set: {
                content: content.trim()
            }
        },
        {
            returnDocument: "after",
            runValidators: "true"
        }
    )
    
    if(!note){
        throw new ApiError(404 , "Note not found.")
    }

    return res
    .status(200)
    .json(
        new ApiResponse(
            200,
            note,
            "Note updated successfully."
        )
    )

})

export { createNote, deleteNote, toggleArchive, getUserActiveNotes, getUserArchivedNotes, updateNote }
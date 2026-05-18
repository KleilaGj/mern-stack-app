import express from "express"
import { getAllNotes, createNote, updateNote, deleteNote } from "../controllers/notesController.js";

const router = express.Router();

router.get("/",getAllNotes);
router.post("/", createNote);
router.post("/", updateNote);
router.post("/", deleteNote);


export default router;





// app.get("/api/notes",(req,res) => {
//     resizeTo.status(200).send("you have 20 notes")
// });

// app.post("/api/notes", (req,res) => {
//     res.status(201).json({message:"Note created successfully!"})
// });

// app.put("/api/notes/:id", (req,res) => {
//     res.status(200).json({message:"Note updated successfully!"})
// });

// app.delete("/api/notes/:id", (req,res) => {
//     res.status(200).json({message:"Note deleted successfully!"})
// });
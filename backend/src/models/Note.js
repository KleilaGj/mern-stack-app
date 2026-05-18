import mongoose from "mongoose";

// 1. Create a schema/deisgn
// 2. Create a model based on the schema

const noteSchema = new mongoose.Schema(
    {
        title: {
            type:String,
            required: true,
        },
        content: {
            type:String,
            required: true, 
        },
    },
    { timestamps: true }
);

const Note = mongoose.model("Note", noteSchema)

export default Note
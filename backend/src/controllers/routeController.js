import Note from '../models/Note.js'

export async function CreateNotes(req, res) {
    try {
        const { title, content } = req.body;
        const newNote = new Note({ title, content });
        const savedNote = await newNote.save();

        return res.status(201).json(savedNote);
    } catch (e) {
        console.error("Error while getting all notes", e);
        res.json(500).json({ message: "Internal server error" });
    }
}

export async function GetAllNotes(req, res) {
    try {
        const notes = await Note.find().sort({createdAt: -1});
        return res.status(200).json(notes);
    } catch (e) {
        console.error("Error while getting all notes", e);
        res.json(500).json({ message: "Internal server error" });
    }
}

export async function GetANote(req, res) {
    try {
        const aNote = await Note.findById(req.params.id);
        if (!aNote) {
            return res.status(404).json("Note not found !")
        } else {
            return res.status(200).json(aNote);
        }
    } catch (e) {
        console.error("Error while getting all notes", e);
        res.json(500).json({ message: "Internal server error" });
    }
}

export async function UpdateNote(req, res) {
    try {
        const { title, content } = req.body;
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, { title, content }, { new: true });
        if (!updatedNote) {
            return res.status(404).json("Note not found !")
        } else {
            return res.status(200).json(updatedNote);
        }
    } catch (e) {
        console.error("Error while getting all notes", e);
        res.json(500).json({ message: "Internal server error" });
    }
}

export async function DeleteNote(req, res) {
    try {
        const deleteNote = await Note.findByIdAndDelete(req.params.id);
        if (!deleteNote) {
            return res.status(404).json("Note not found !")
        } else {
            return res.status(200).json("Note deleted SUCCESSFULLY !");
        }
    } catch (e) {
        console.error("Error while getting all notes", e);
        res.status(500).json({ message: "Internal server error" });
    }
}
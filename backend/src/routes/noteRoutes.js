import express from 'express';
import { CreateNotes, DeleteNote, GetAllNotes, GetANote, UpdateNote } from '../controllers/routeController.js';

const router = express.Router();

router.post("/", CreateNotes);
router.get("/", GetAllNotes);
router.get("/:id", GetANote);
router.put("/:id", UpdateNote);
router.delete("/:id", DeleteNote);


export default router;

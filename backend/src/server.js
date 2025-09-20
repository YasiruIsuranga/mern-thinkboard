import express from 'express';
import dotenv from 'dotenv';
import cors from "cors";

import { ConnectDB } from './config/db.js';
import noteRoutes from "./routes/noteRoutes.js"

dotenv.config();
const app = express();

const PORT = process.env.PORT || 5001;

app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());

app.use("/api/notes", noteRoutes);

ConnectDB().then(() => {
    app.listen(PORT, ()=>{
        console.log("Server run on Port: ",PORT);
    });
});

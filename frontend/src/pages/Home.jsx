import React, { useEffect, useState } from 'react'
import axios from "axios";

import NavBar from '../components/NavBar'
import toast from 'react-hot-toast';
import NoteCard from '../components/NoteCard';
import api from '../lib/axios';
import NoteNotFound from '../components/NoteNotFound';


function Home() {
    const [loading, setLoadnig] = useState(true);
    const [notes, setNotes] = useState([]);

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const resNotes = await api.get("/notes");
                console.log(resNotes.data);
                setNotes(resNotes.data);
            } catch (e) {
                console.log("error while fetching notes to frontend", e);
                toast.error("Faild to fetch Notes");
            } finally {
                setLoadnig(false);
            }
        }

        fetchNotes();
    }, [])
    return (
        <div className='min-h-screen'>
            <NavBar />
            <div className='max-w-6xl mx-auto p-4 mt-6'>
                {loading && <div className='text-center text-primary py-10'>Loading...</div>}
                {notes.length === 0 && <NoteNotFound />}
                {notes.length > 0 && (
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                        {notes.map((note) => (
                            <NoteCard key={note._id} note={note} setNotes={setNotes}/>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Home
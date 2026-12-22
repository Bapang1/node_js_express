// const express = require("express")

// const app = express()
// app.use(express.json)

// const notes = []

// app.post('/notes',(req,res)=>{
//     notes.push(req.body);

//     res.status(201).json({message:"note created Successfully"})
    
// })

// app.get('/notes',(req, res)=>{
//     res.status(201).json({
//         message:"note created Successfully",
//         notes:notes
//     })
// })

// app.delete('/notes/:index',(req,res)=>{
//     const index = req.params.index

//     delete notes[notes]

//     res.status(201).json({message:"note created Successfully"})
    
// })

// app.patch("/notes/:index",(req,res)=>{
//     const index = req.params.index
//     const description = req.body.description

//     notes [ index ].description = description

//     res.status(201).json({
//         message:"note created Successfully"
//     })
    
// })


// module.exports = app

const express = require("express");

const app = express();

// Middleware
app.use(express.json());

// Temporary in-memory storage
const notes = [];

// CREATE NOTE
app.post("/notes", (req, res) => {
    const { description } = req.body;

    if (!description) {
        return res.status(400).json({
            message: "Description is required"
        });
    }

    const newNote = {
        id: Date.now(),
        description
    };

    notes.push(newNote);

    res.status(201).json({
        message: "Note created successfully",
        note: newNote
    });
});

// GET ALL NOTES
app.get("/notes", (req, res) => {
    res.status(200).json({
        message: "Notes fetched successfully",
        notes
    });
});

// DELETE NOTE
app.delete("/notes/:index", (req, res) => {
    const index = Number(req.params.index);

    if (!Number.isInteger(index) || index < 0 || index >= notes.length) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    const deletedNote = notes.splice(index, 1);

    res.status(200).json({
        message: "Note deleted successfully",
        note: deletedNote[0]
    });
});

// UPDATE NOTE
app.patch("/notes/:index", (req, res) => {
    const index = Number(req.params.index);
    const { description } = req.body;

    if (!Number.isInteger(index) || index < 0 || index >= notes.length) {
        return res.status(404).json({
            message: "Note not found"
        });
    }

    if (typeof description !== "string" || !description.trim()) {
        return res.status(400).json({
            message: "Valid description is required"
        });
    }

    notes[index].description = description;

    res.status(200).json({
        message: "Note updated successfully",
        note: notes[index]
    });
});

module.exports = app;

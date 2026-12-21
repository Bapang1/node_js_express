const express = require("express")

const app = express()
app.use(express.json)

const notes = []

app.post('/notes',(req,res)=>{
    notes.push(req.body);

    res.status(201).json({message:"note created Successfully"})
    
})

app.get('/notes',(req, res)=>{
    res.status(201).json({
        message:"note created Successfully",
        notes:notes
    })
})

app.delete('/notes/:index',(req,res)=>{
    const index = req.params.index

    delete notes[notes]

    res.status(201).json({message:"note created Successfully"})
    
})


module.exports = app
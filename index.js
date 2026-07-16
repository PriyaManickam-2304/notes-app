const fs = require('fs');
const express = require('express');
const app = express();
app.use(express.json());
app.use(express.static('public'));
const PORT = 3000;
let notes = [];
if (fs.existsSync('notes.json')) {
  notes = JSON.parse(fs.readFileSync('notes.json'));
}
let nextId = 1;
function saveNotes() {
  fs.writeFileSync('notes.json', JSON.stringify(notes));
}

app.get('/', (req, res) => {
  res.send('Hello Priya! Your server is working 🎉');
});
// Get all notes
app.get('/notes', (req, res) => {
  res.json(notes);
});

// Add a new note
app.post('/notes', (req, res) => {
  const note = {
    id: nextId++,
    text: req.body.text,
  };
  notes.push(note);
  saveNotes();
  res.json(note);
});

// Delete a note
app.delete('/notes/:id', (req, res) => {
  const id = parseInt(req.params.id);
  notes = notes.filter((note) => note.id !== id);
  saveNotes();
  res.json({ success: true });
});
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

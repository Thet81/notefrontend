
import Note from "./components/Note"
import { useState } from "react"
const App = ()=> {
  const [notes, setNotes] = useState([
  {
    id: 1,
    content: 'HTML is easy',
    important: true
  },
  {
    id: 2,
    content: 'Browser can execute only JavaScript',
    important: false
  },
  {
    id: 3,
    content: 'GET and POST are the most important methods of HTTP protocol',
    important: true
  }
])
const [newNote, setNewNote] = useState('add new note')
const [showAll, setShowAll] = useState(true)

const addNote = (e)=> {
  e.preventDefault()
  const noteObject = {
    content : newNote,
    important : Math.random() > 0.5,
    id : String(notes.length + 1)
  }
  setNotes(notes.concat(noteObject))
  setNewNote('')
  console.log(notes)
}
//  we must assign an event handler to synchronizes the changes made to the input to the 
// component's state
const handleChange = (e)=> {
  setNewNote(e.target.value)
}
let notesToShow = showAll ? notes : notes.filter(note=> note.important)
return (
  <div>
    <h1>Notes</h1>
    <div>
      <button onClick={()=>setShowAll(!showAll)}>{showAll ? 'important' : 'all'}</button>
    </div>
   <ul>
     {
      notesToShow.map((note)=> (
        <Note key={note.id} content = {note.content}/>
      ))
    }
   </ul>
   <form onSubmit={addNote}>
    <input 
      type="text"
      value = {newNote}
      onChange={handleChange}
      />
    <button type="submit">save</button>
   </form>
  </div>
)
}

export default App
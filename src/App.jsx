
import Note from "./components/Note"
import { useState, useEffect } from "react"
import axios from 'axios'

const App = ()=> {
const [notes, setNotes] = useState([])
const [newNote, setNewNote] = useState('add new note')
const [showAll, setShowAll] = useState(true)

useEffect(()=> {
  console.log('effect')
  axios.get('http://localhost:3001/notes')
  .then(response=> {
    console.log('promise fullfilled')
    setNotes(response.data)
  })
},[])
console.log('render', notes.length, 'notes')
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
 console.log(notes)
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
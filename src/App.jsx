
import Note from "./components/Note"
import { useState, useEffect } from "react"
import NoteServices from './services/notes'
import Footer from "./components/Footer"
import Notification from "./components/Notification"
const App = ()=> {
const [notes, setNotes] = useState([])
const [newNote, setNewNote] = useState('add new note')
const [showAll, setShowAll] = useState(true)
const [errorMessage, setErrorMessage] = useState(null)
const [count ,setCount] = useState(0)

useEffect(()=> {
  console.log('effect')
  NoteServices.getAll()
    .then(initialnotes=> {
      console.log('promise success')
      setNotes(initialnotes)
    })
    console.log('outer code in effect')
},[])
// console.log('render', notes.length, 'notes')

const addNote = (e)=> {
  e.preventDefault()

  const noteObject = {
    content : newNote,
    important : Math.random() > 0.5,
  }
  NoteServices.create(noteObject)
    .then(response=> {
      setNotes(notes.concat(response))
    })
 
}
//  we must assign an event handler to synchronizes the changes made to the input to the 
// component's state
const handleChange = (e)=> {
  setNewNote(e.target.value)
}

const toggleImportanceOf = (id)=> {
  console.log('note with id of ', id , 'needs to be toggled')
  const note = notes.find(n => n.id === id)
  const updatedNote = {...note, important : !note.important}

  NoteServices.update(id,updatedNote)
    .then(response=> {
      setNotes(notes.map(note => note.id === id ? response : note))
    })
    .catch(err=> {
      setErrorMessage(err)
      setTimeout(()=> {
        setErrorMessage(null)
      },3000)
    })
}

const changeCount = ()=> {
  setCount(count + 1)
}

let notesToShow = showAll ? notes : notes.filter(note=> note.important)
// conditional rendering 
// if the data is null do not render anything at all
if (notes === null) {
  return null
}

console.log('rendering')

return (
 
  <div>
    <button onClick={changeCount}>Increase Count</button>
    <Notification message={errorMessage}/>
    <h1>Notes</h1>
    <div>
      <button onClick={()=>setShowAll(!showAll)}>{showAll ? 'important' : 'all'}</button>
    </div>
   <ul>
     {
      notesToShow.map((note)=> (
        <Note key={note.id}
              note = {note}
              toggleImportanceOf={()=>toggleImportanceOf(note.id)}
              />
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
   <Footer/>
  </div>
)
}

export default App
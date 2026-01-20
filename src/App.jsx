
import Note from "./components/Note"

const App = ()=> {
  const notes = [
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
]

// fixed the bug

// checkout
// main branch is doing greate
return (
  <div>
   <ul>
     {
      notes.map((note)=> (
        <Note content = {note.content}/>
      ))
    }
   </ul>
  </div>
)
}

export default App
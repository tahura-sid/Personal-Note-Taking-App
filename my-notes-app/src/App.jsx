import React, { useState } from 'react'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList'
const App = () => {

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: ""
  })

  const [notes, setNotes] = useState([])

  const [searchTerm, setSearchTerm] = useState("")

  const [selectedCat , setSelectedCat] = useState("All")
  
  const [editId, setEditId] = useState(null)


  return (
    <>
    <div>
    <NoteForm
     formData={formData}
     setFormData={setFormData}
     notes={notes}
     setNotes={setNotes}/>

    <NoteList notes={notes}/>

    </div>
    
    
    </>
  )
}

export default App
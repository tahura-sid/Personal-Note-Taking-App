import React, { useEffect, useState } from 'react'
import NoteForm from './components/NoteForm'
import NoteList from './components/NoteList'
import SearchBar from './components/SearchBar'
const App = () => {

  const [formData, setFormData] = useState({
    title: "",
    content: "",
    category: ""
  })


  const [searchTerm, setSearchTerm] = useState("")

  const [selectedCat , setSelectedCat] = useState("All")
  
  const [editId, setEditId] = useState(null)


  //Local storage persistant
  const [notes, setNotes] = useState(()=>{
    const saved = localStorage.getItem("notes")
    if (!saved) return []
      try{
        return JSON.parse(saved)
      }catch{return []}
    
    },[])


  useEffect(()=>{
    console.log("Saving",notes)
    const jsonNotes = JSON.stringify(notes)
    localStorage.setItem("notes",jsonNotes)

  },[notes])

  //handle delete
  const handleDelete = (id) => {
  const updatedNotes =  notes.filter(note=> note.id !== id)
  
    setNotes(updatedNotes)

  }

  //handle add
  const handleAdd = () =>{
    //Edit mode
    console.log(editId)
    if(editId!==null){
      const updatedNotes = notes.map((note)=>
      note.id === editId
        ?{...note,...formData,category: formData.category.trim().toLowerCase()}
        : note)

      setNotes(updatedNotes)
      setEditId(null)
    }else{
    const newId = 
        notes.length > 0
          ? Math.max(...notes.map((n)=>n.id))+1
          :1

    const normalisedCategory = formData.category.trim().toLowerCase()

    const newNote = {id:newId, ...formData,
      category : normalisedCategory
    }

    setNotes([...notes,newNote])
    }

    setFormData({
        title:"",
        content:"",
        category:""
    })
    }

  //handle edit function
  const handleEdit = (note) => {
    setEditId(note.id)
    setFormData({
      title: note.title,
      content: note.content,
      category:note.category
    })
}

  //filtering search logic for search bar
  const search = searchTerm.toLowerCase()
  const searchedNotes = notes.filter((note)=>
  note.title.toLowerCase().includes(search)||
  note.content.toLowerCase().includes(search)||
  note.category.toLowerCase().includes(search)
  )

  //filtering logic by categories 
  const categories = ["All",
    ...new Set(notes.map(note => note.category))
  ]
  console.log(categories)

  //filtering catlogic
  const finalNotes = searchedNotes.filter((note)=>{
    if (selectedCat === "All")
    {return true}
    else{
      return note.category === selectedCat
      
    }
  })
  


  return (
    <>
    <div>
    <NoteForm
     formData={formData}
     setFormData={setFormData}
     notes={notes}
     setNotes={setNotes}
     onAdd = {handleAdd}
     editId={editId}
     
     />

    <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} categories={categories} selectedCat={selectedCat} setSelectedCat={setSelectedCat}/>

    

    <NoteList notes={finalNotes} onDelete={handleDelete} onEdit={handleEdit}/>

    </div>
    
    
    </>
  )
}

export default App
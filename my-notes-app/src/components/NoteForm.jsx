import React from 'react'

const NoteForm = ({formData, setFormData, notes, setNotes}) => {

    const handleChange = (e) =>{
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleAdd = () =>{
        const newId = 
            notes.length > 0
            ? Math.max(...notes.map(n=>n.id))+1
            :1

        const newNote = {id:newId, ...formData}

        setNotes([...notes,newNote])

        setFormData({
            title:"",
            content:"",
            category:""
        })
    }

    console.log(notes)

  return (
    <>
    <div className='p-6 bg-white mx-auto rounded-lg shadow-md max-w-md mb-8 mt-8'>
        <div className='flex flex-col gap-4'>
            <h1 className='font-semibold text-xl'>Add Your Note</h1>

            <label className='font-md text-gray-700' htmlFor="title">Title: </label>
            <input 
            className='border rounded-lg p-1 bg-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500' 
            type="text" placeholder='Add title' id = "title" name = "title" value = {formData.title}
            onChange={handleChange}/>

            <label className='font-md text-gray-700' htmlFor="content">Content: </label>
            <textarea 
            className='border rounded-lg p-1 bg-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500'
            name="content" placeholder='Type something...' value={formData.content} 
            onChange={handleChange}/>

            <label className='font-md text-gray-700' htmlFor="category">Category: </label>
            <input 
            className='border rounded-lg p-1 bg-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500'
            type="text" id = "category" placeholder='Add the Category' name = "category" value = {formData.category}
            onChange={handleChange}/>

            <button className='bg-blue-500 px-2 py-1 text-white hover:bg-blue-600 rounded-md'
            onClick={()=>handleAdd()}>Add Note</button>
            {console.log(notes)}


        </div>
    </div>
    
    
    </>
  )
}

export default NoteForm
import React from 'react'
import NoteCard from './NoteCard'

const NoteList = ({notes, onDelete, onEdit}) => {
    if (notes.length === 0){
        return(
            <p className='text-center text-gray-500 mt-8'>
                No notes yet. Add your first note!
            </p>
        )
    }
  return (
    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6'>
        {notes.map((note)=>(
            <NoteCard key={note.id} note={note} onDelete={onDelete} onEdit={onEdit}/>
    ))}
    
    </div>
  )
}

export default NoteList
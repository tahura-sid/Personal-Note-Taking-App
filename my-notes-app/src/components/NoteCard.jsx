import React from 'react'

const NoteCard = ({note}) => {
  return (
    <div className='bg-gray-300 rounded-lg shadow-2xl p-6 '>
        <h2 className='text-lg font-bold'>{note.title}</h2>
        <p className='text-gray-600'>{note.content} </p>
        <span className='
        inline-block
        px-2
        py-1
        rounded-full
        bg-gray-100 '>{note.category}</span>

        <div className='flex gap-2 mt-4'>
            <button className='bg-green-400 px-5 py-1 rounded-full text-white shadow-md hover:bg-green-500'>Edit</button>
            <button className='bg-red-400 rounded-full px-4 py-1 shadow-lg text-white hover:bg-red-500'>Delete</button>
        </div>
    </div>
  )
}

export default NoteCard
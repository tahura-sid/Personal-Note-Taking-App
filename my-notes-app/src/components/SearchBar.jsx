import React from 'react'

const SearchBar = ({searchTerm, setSearchTerm, categories,selectedCat, setSelectedCat}) => {
  return (
    <div className='p-4  mx-4  flex justify-center'>
      <input 
      className='w-full max-w-lg p-2 rounded-md ring-1 ring-gray-400 shadow-lg outline-none'
      type="text" placeholder='Search notes...' value={searchTerm} onChange={(e)=>setSearchTerm(e.target.value)} />
      <select 
      value={selectedCat}
      onChange={(e)=>setSelectedCat(e.target.value)}>
        {categories.map((category)=>(
          <option
            key={category}
            value={category}>
            {category}
          </option>
        ))}
      </select>
    </div>
  )
}

export default SearchBar
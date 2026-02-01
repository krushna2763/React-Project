import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { setQuery } from '../redux/features/searchSlice'

const SearchBar = () => {

  const [text, setText] = useState('')
  const dispatch = useDispatch() // ✅ hook at top level

  const handleSubmit = (e) => {
    e.preventDefault()
    dispatch(setQuery(text))
    setText('')
  }

  return (
    <div className="w-full p-5">
      <form
        onSubmit={handleSubmit}
        className="flex gap-5 p-10 bg-(--c1) rounded items-center justify-center"
      >
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
          type="text"
          placeholder="Search..."
          className="w-full py-2 px-4 rounded outline-none border-2 bg-gray-800 text-xl text-white"
        />

        <button
          type="submit"
          className="bg-blue-500 active:scale-95 py-2 px-4 m-5 text-xl rounded"
        >
          Search
        </button>
      </form>
    </div>
  )
}

export default SearchBar

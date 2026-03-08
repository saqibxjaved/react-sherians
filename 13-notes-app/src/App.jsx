import React, { useState } from 'react'

const App = () => {
  // 1. STATE: To hold input values
  const [title, setTitle] = useState("")
  const [desc, setDesc] = useState("")

  // 2. STATE: To hold the list of all notes
  const [mainTask, setMainTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()
    
    // Simple validation so we don't add empty notes
    if(!title) return;

    // Add new note to the list
    setMainTask([...mainTask, { title, desc }])
    
    // Clear the inputs
    setTitle("")
    setDesc("")
  }

  const deleteHandler = (i) => {
    let copyTask = [...mainTask]
    copyTask.splice(i, 1)
    setMainTask(copyTask)
  }

  // Helper to render the notes list
  let renderTask = <h2 className='text-gray-500 font-medium'>No Notes Available</h2>

  if (mainTask.length > 0) {
    renderTask = mainTask.map((t, i) => {
      return (
        <div key={i} className='bg-white text-black rounded-2xl p-6 min-h-50 flex flex-col justify-between shadow-lg'>
           <div>
             <h5 className='text-2xl font-bold mb-2 break-word'>{t.title}</h5>
             <p className='text-gray-600 text-sm whitespace-pre-wrap break-word'>{t.desc}</p>
           </div>
           
           <button 
             onClick={() => deleteHandler(i)}
             className='bg-red-500 text-white px-3 py-1 rounded-md text-sm mt-4 self-start hover:bg-red-600 transition'
           >
             Delete
           </button>
        </div>
      )
    })
  }

  return (
    <div className='min-h-screen bg-black text-white p-8 md:p-12 flex flex-col md:flex-row gap-12'>
      
      {/* LEFT SIDE: The Form */}
      <div className='w-full md:w-1/3 flex flex-col gap-8'>
        <h1 className='text-4xl font-bold tracking-tight'>Add Notes</h1>
        
        <form onSubmit={submitHandler} className='flex flex-col gap-6'>
            <input 
              type="text" 
              className='bg-transparent border-2 border-zinc-700 rounded-lg p-4 text-xl text-white placeholder-zinc-500 outline-none focus:border-white transition-colors'
              placeholder='Enter Notes Heading'
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            
            <textarea 
              className='bg-transparent border-2 border-zinc-700 rounded-lg p-4 h-60 text-lg text-white placeholder-zinc-500 outline-none resize-none focus:border-white transition-colors'
              placeholder='Write Details'
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
            ></textarea>
            
            <button className='bg-white text-black font-bold py-4 rounded-lg hover:bg-gray-200 transition-all active:scale-95'>
              Add Note
            </button>
        </form>
      </div>

      {/* DIVIDER LINE (Visible on Desktop) */}
      <div className='hidden md:block w-px bg-zinc-700'></div>

      {/* RIGHT SIDE: The List */}
      <div className='w-full md:w-2/3'>
         <h1 className='text-4xl font-bold mb-8'>Recent Notes</h1>
         
         {/* This Grid layout makes the cards look like the screenshot */}
         <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'>
            {renderTask}
         </div>
      </div>

    </div>
  )
}

export default App
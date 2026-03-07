import React, { useState } from 'react'

const App = () => {
  
  const [title, setTitle] = useState('')

  const submit =(e) =>{
    e.preventDefault()
    console.log("Form submitted by " + title)
    setTitle('')
  }

  return (
    <div>
      <form onSubmit={(e)=>{
        submit(e)
      }}>
        <input type="text" placeholder='Enter deatils'
        value={title}
        onChange={(e)=>
        setTitle(e.target.value)
        }/>
        <button>Submit</button>
        </form>  
    </div>
  )
}

export default App

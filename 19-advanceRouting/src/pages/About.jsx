import React from 'react'
import { useNavigate } from 'react-router-dom'

const About = () => {
  let navigate = useNavigate()
  const btnclicked = () => {
    navigate('/')
  }

  return (
    <div>
      <button onClick={btnclicked} className='bg-emerald-400 px-5 py-3 rounded m-2 cursor-pointer active:scale-95'>Go Home</button>
      <h1>About Us</h1>
    </div>
  )
}

export default About

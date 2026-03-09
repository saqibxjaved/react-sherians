import React, { useEffect, useState } from 'react'
import axios from 'axios'

const App = () => {

  const [userData, setuserData] = useState([])
  const [index, setindex] = useState(1)

  // FIX: Moved getData INSIDE useEffect
  // This ensures it always sees the latest 'index'
  useEffect(function () {
    
    const getData = async () => {
      // Added console log so you can SEE it working in the browser console
      console.log("Fetching page:", index);
      
      const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
      setuserData(response.data)
    }

    getData()

  }, [index]) // This tells React: "Run this whole block whenever 'index' changes"

  let printUserData = 'user is not defined'
  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {
      return (
        <div key={idx} className='w-1/4 p-2'>
          <img 
            src={elem.download_url} 
            alt={elem.author} 
            className='h-40 w-full rounded object-cover' 
          />
        </div>
      )
    })
  }

  return (
    <div className='fixed inset-0 content-start overflow-auto bg-black p-2'>
      <div className='flex flex-wrap ' >
        {printUserData}
      </div>
      
      {/* Navigation Buttons */}
      <div className='flex justify-center py-4 px-2 gap-5' >
        <button style={{ opacity: index <= 1 ? 0.5 : 1 }}
          onClick={() => {
            if (index > 1) {
              setindex((prev) => prev - 1)
            }
          }}
          className='bg-amber-400 font-bold text-black rounded py-2 px-4 hover:bg-amber-500'>
          Previous
        </button>
        <h3 className='text-amber-50' >Page {index} </h3>
        <button 
          onClick={() => {
            // Increased limit just in case you want to see more pages
            if (index < 100) { 
              setindex((prev) => prev + 1)
            }
          }}
          className='bg-amber-400 font-bold text-black rounded py-2 px-4 hover:bg-amber-500' >
          Next Page
        </button>
      </div>

    </div>
  )
}

export default App
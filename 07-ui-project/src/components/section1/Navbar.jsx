import React from 'react'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center py-7 px-12'>
      <h4 className='bg-black text-white rounded-full py-2 px-5 uppercase'>target audience</h4>
      <button className='bg-gray-200 text-black rounded-full py-2 px-5 uppercase text-sm tracking-wider'>Digital banking platform</button>
    </div>
  )
}

export default Navbar

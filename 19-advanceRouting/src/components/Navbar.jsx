import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <div className='flex py-5 px-8 bg-cyan-600 items-center justify-between'>
            <h2 className='text-xl font-bold' >Resonate</h2>
            <div className='flex gap-8'>
                <Link className='text-xl font-bold' to="/">Home</Link>
                <Link className='text-xl font-bold' to="/about">About</Link>
                <Link className='text-xl font-bold' to="/contact">Contact</Link>
                <Link className='text-xl font-bold' to="/product">Product</Link>
                <Link className='text-xl font-bold' to="/courses">Courses</Link>
            </div>
        </div>
    )
}

export default Navbar

import React from 'react'
import { Outlet } from 'react-router-dom'

const Product = () => {
    return (
        <div className='px-6 py-6'>
            <Outlet />
        </div>
    )
}

export default Product

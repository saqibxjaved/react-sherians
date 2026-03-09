import React from 'react'
import { Link } from 'react-router-dom'

const ProductIndex = () => {
  return (
    <div>
      <h1>Product</h1>
      <div className='flex justify-center gap-10'>
        <Link to='men-collection'>Men's Collection</Link>
        <Link to='women-collection'>Women's Collection</Link>
      </div>
    </div>
  )
}

export default ProductIndex

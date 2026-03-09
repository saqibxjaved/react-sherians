import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import ProductIndex from './pages/ProductIndex'
import NotFound from './pages/NotFound'
import MenCollection from './pages/MenCollection'
import WomenCollection from './pages/WomenCollection'
import Courses from './pages/Courses'
import CourseDetails from './pages/CourseDetails'

const App = () => {
  return (
    <div className='h-screen bg-black text-white '>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/courses' element={<Courses />} />
        <Route path='/courses/:id' element={<CourseDetails />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/product' element={<Product />}>
          <Route index element={<ProductIndex />} />
          <Route path='men-collection' element={<MenCollection />} />
          <Route path='women-collection' element={<WomenCollection />} />
        </Route>

        <Route path='*' element={<NotFound />} />
      </Routes>
      <Footer />
    </div>
  )
}

export default App

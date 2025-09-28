import React from 'react'
import { Routes, Route } from 'react-router'
import { Home } from './components/Home'
import About from './components/About'
import Contact from './components/Contact'
import Login from './components/Login'
import NotFound from './components/NoteFound'
import Header from './components/Header'
import { Product } from './components/Product'
import { Detail } from './components/Detail'

const App = () => {
  return (
    <>
      <Header/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Login" element={<Login />} />
        <Route path="*" element={<NotFound />} />

        <Route path="/product" element={<Product />} />
        <Route path="/detail" element={<Detail />} />
      </Routes>
    </>
  )
}

export default App
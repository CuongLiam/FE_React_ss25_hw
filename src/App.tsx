import React from 'react'
import { Route, Routes } from 'react-router'
import { Home } from './components/Home'
import About from './components/About'
import Contact from './components/Contact'

const App = () => {
  return (
    <Routes>
      <Route path="/Home" element= {<Home/>}></Route>
      <Route path="/About" element= {<About/>}></Route>
      <Route path="/Contact" element= {<Contact/>}></Route>
    </Routes>
  )
}

export default App
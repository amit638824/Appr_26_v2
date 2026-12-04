import React from 'react'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap/dist/js/bootstrap.bundle.js'
import { Route, Routes } from 'react-router-dom'
import Login from './components/Login'
import Register from './components/Register'
import View from './components/View'
import Create from './components/Create'

const App = () => {
  return (
    <>
      <Routes>
        {/* public */}
        <Route path='/' element={<Login/>}/>
        <Route path='/register' element={<Register/>}/>
        {/* protected */}
        <Route path='/dashboard/view' element={<View/>}/>
        <Route path='/dashboard/create' element={<Create/>}/>
      </Routes>
    </>
  )
}

export default App

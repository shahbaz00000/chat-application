import { useState } from 'react'
import React from 'react'
import Login from './pages/auth/login'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
     <Route path="/login" element={<Login />} />
     </Routes>
    </BrowserRouter>
  )
}

export default App


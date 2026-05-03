import React from 'react'
import MainHeader from './assets/Pages/MainHeader'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SectionOne from './assets/Pages/SectionOne'
import Login from './assets/Pages/Login'

export default function App() {
  return (
    <BrowserRouter>
    <MainHeader />
    <Routes>
      <Route path='/' element={<SectionOne />} />
      <Route path='/Login' element={<Login />} />
    </Routes>
    </BrowserRouter>
  )
}

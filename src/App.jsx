import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AddVol from './components/AddVol'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AddVol />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

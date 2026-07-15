import { useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ViewVol from './components/ViewVol'

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="view" element={<ViewVol />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App

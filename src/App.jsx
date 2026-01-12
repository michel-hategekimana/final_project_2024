import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import Layout from './pages/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Login from './pages/Login'
import Signup from './pages/Signup'

import Plumbing from './pages/Plumbing'
import Electrical from './pages/Electrical'
import Painting from './pages/Painting'
import HairStyle from './pages/HairStyle'
import Carpentry from './pages/Carpentry'
import Photography from './pages/Photography'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path='about' element={<About />} />
            <Route path='services' element={<Services />} />
            <Route path='login' element={<Login />} />
            <Route path='signup' element={<Signup />} />
            <Route path='plumbing' element={<Plumbing />} />
            <Route path='electrical' element={<Electrical />} />
            <Route path='painting' element={<Painting />} />
            <Route path='carpentry' element={<Carpentry />} />
            <Route path='hairstyle' element={<HairStyle />} />
            <Route path='photography' element={<Photography />} />




          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
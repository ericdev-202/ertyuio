import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './Login'
import ProtectedRoute from './ProtectedRoute'
import Home from './components/Home/Home'
import AddProcess from './components/Home/AddProcess'
import Dashadmin from './components/Dashboard/Dashadmin'
import ClientManager from './components/Home/ClientManager'
import Clientadmin from './components/Client/Clientadmin'
import HomeClient from './components/Client/HomeClient'


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Login />}></Route>
        <Route path='/Dash' element={<Dashadmin />}></Route>
        <Route path='/home' element={<ProtectedRoute allowedRoles={["admin"]}><Home /></ProtectedRoute> }></Route>
        <Route path='/process' element={<AddProcess />}></Route>
        <Route path='/newclient' element={<ClientManager />}></Route>
        <Route path='/clientdash' element={<Clientadmin />}></Route>
        <Route path='/client' element={<ProtectedRoute allowedRoles={["client"]}><HomeClient /></ProtectedRoute>}></Route>

        
      </Routes>
    </BrowserRouter>

  )
}

export default App

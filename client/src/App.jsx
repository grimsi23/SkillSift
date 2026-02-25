import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Dashboard from './pages/Dashboard'
import Home from './pages/Home/Home'
import Pricing from './pages/Home/Pricing'
import Navbar from './pages/Navbar'
import VerifyOTP from './pages/verifyOTP'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'
import PrivateRoute from './routes/PrivateRoute'

function App() {

  return (
    <div className="min-h-screen w-full">
      <Routes>
        <Route path='/navbar' element={<Navbar/>} />
        <Route path='/' element={<Home />} />
        <Route path='/pricing' element={<Pricing/>}/>
        <Route path='/login' element={<Login />} />
        <Route path='/signup' element={<Signup />} />
        <Route path='/verify-otp' element={<VerifyOTP/>}/>
        <Route path='/forgot-password' element={<ForgotPassword/>}/>
        <Route path='/reset-password' element={<ResetPassword/>} />
        <Route path="/dashboard" element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        } />
      </Routes>
    </div>
  )
}

export default App

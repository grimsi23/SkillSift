import React, { useState } from 'react'
import logo from "../assets/logo.png"
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const ResetPassword = () => {
    const [password,setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("")
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault();
        if(password !== confirmPassword){
            toast.error("Password do not match")
        }
        console.log("Password Reset Successfully")
    }
  return (
    <div className='min-h-screen bg-[url("https://assets.prebuiltui.com/images/components/hero-section/hero-purlecyan-gradientimg.png")] bg-cover bg-center bg-no-repeat'>
        <img src={logo} alt="SkillSift Logo" className='h-40' />
        <div className="mt-50 flex items-center justify-center  px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-md p-8 rounded-3xl shadow-xl text-center"
      >
        <h2 className="text-3xl font-semibold text-gray-900">
          Reset Password
        </h2>

        <input
          type="password"
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full mt-6 h-12 border border-gray-300 rounded-full px-5 outline-none"
        />

        <input
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
          className="w-full mt-4 h-12 border border-gray-300 rounded-full px-5 outline-none"
        />

        <button
          type="submit"
          className="w-full mt-6 h-11 rounded-full text-white bg-gradient-to-br from-emerald-600 to-green-400 hover:opacity-90 transition"
        >
          Update Password
        </button>
      </form>
    </div>
      
    </div>
  )
}

export default ResetPassword

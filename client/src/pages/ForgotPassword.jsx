import React, { useState } from 'react'
import logo from "../assets/logo.png"
import { useNavigate } from 'react-router-dom'

const ForgotPassword = () => {
    const [email, setEmail] = useState("")
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!email) return;
        console.log("Send OTP to:", email);
    }
    return (
        <div className='min-h-screen bg-[url("https://assets.prebuiltui.com/images/components/hero-section/hero-purlecyan-gradientimg.png")] bg-cover bg-center bg-no-repeat'>
            <img src={logo} alt="SkillSift Logo" className='h-40' />
            <div className='flex items-center justify-center mt-50 px-4'>
                <form className='bg-white w-full max-w-md p-8 rounded-3xl shadow-xl text-center '>
                    <h2 className='text-3xl font-semibold text-gray-900'>
                        Forgot Password
                    </h2>
                    <p className='text-sm text-gray-500 mt-2'>
                        Enter your registered email to recieve OTP
                    </p>

                    <input required type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full mt-6 h-12 border border-gray-300 rounded-full px-5 outline-none focus:ring-2 focus:ring-green-500" />

                    <button type="submit"
                        className="w-full mt-6 h-11 cursor-pointer rounded-full text-white bg-gradient-to-br from-emerald-600 to-green-400 hover:opacity-90 transition">
                        Send OTP
                    </button>
                </form>
            </div>

        </div>

    )
}

export default ForgotPassword

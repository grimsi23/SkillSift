import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { useLocation, useNavigate } from 'react-router-dom'
import logo from "../assets/logo.png"

const verifyOTP = () => {
    
    const state = useLocation()
    const navigate = useNavigate();
    const [otp,setOtp] = useState(["","","","","",""])
    const [timeLeft,setTimeLeft] = useState(30);

    const purpose = state?.purpose;
    const email = state?.email;
    if(!purpose){
        navigate("/login");
        return;
    }


    //countdown timer
    useEffect(() => {
        if(timeLeft === 0) rteurn;
        const timer = setInterval(() => {
            setTimeLeft((prev) => prev-1);
        },1000);

        return ()=> clearInterval(timer);
    },[timeLeft])

    const handleChange = (value,index) => {
        if (!/^\d?$/.test(value)) return;
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);

        // auto focus next
        if (value && index < 5) {
          document.getElementById(`otp-${index + 1}`).focus();
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const finalOtp = otp.join("");

        if(finalOtp.length !== 6){
            toast.error("Please enter complete OTP")
            return;
        }
        console.log("OTP Submitted:", finalOtp);
        if(purpose === 'signup'){
            navigate("/")
        }
        if(purpose === 'resetPassword'){
            navigate("/reset-password")
        }
    };
  return (
    <div className=' min-h-screen bg-[url("https://assets.prebuiltui.com/images/components/hero-section/hero-purlecyan-gradientimg.png")] bg-cover bg-center bg-no-repeat'>
        <img src={logo} alt="SkillSift Logo" className='h-40'/>
        <div className="mt-50 flex items-center justify-center  px-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-xl rounded-3xl p-8 w-full max-w-md text-center"
      >
        <h2 className="text-3xl font-semibold text-gray-900">
          Verify your email
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          We’ve sent a 6-digit OTP to your email
        </p>

        {/* OTP Inputs */}
        <div className="flex justify-between gap-2 mt-8">
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-${index}`}
              type="text"
              maxLength="1"
              value={digit}
              onChange={(e) => handleChange(e.target.value, index)}
              className="w-12 h-12 text-center text-lg font-semibold border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          ))}
        </div>

        {/* Resend */}
        <p className="text-sm text-gray-500 mt-6">
          Didn’t receive code?{" "}
          {timeLeft > 0 ? (
            <span className="text-gray-400">Resend in {timeLeft}s</span>
          ) : (
            <button
              type="button"
              onClick={() => setTimeLeft(30)}
              className="text-green-600 font-medium hover:underline"
            >
              Resend OTP
            </button>
          )}
        </p>

        {/* Verify Button */}
        <button
          type="submit"
          className="w-full mt-8 h-11 rounded-full text-white bg-gradient-to-br from-emerald-600 to-green-400 hover:opacity-90 transition-all"
        >
          Verify OTP
        </button>
      </form>
    </div>
    </div>
  )
}

export default verifyOTP

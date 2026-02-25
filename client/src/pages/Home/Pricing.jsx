import React, { useState } from 'react'
import { motion } from "framer-motion";
import Navbar from '../Navbar';
import razorpay from '../../assets/razorpay_logo.png'
import stripe from '../../assets/stripe_logo.png'
import gpay from '../../assets/gpay_logo.png'
import rupay from '../../assets/rupay_logo.png'
import mastercard from '../../assets/mastercard_logo.png'
import Footer from './Footer';
import { useNavigate } from 'react-router-dom';

const Pricing = () => {

    const [isYearly, setIsYearly] = React.useState(false);
    const navigate = useNavigate();
    const handleViewPlans = () => {
        document.getElementById("pricing-cards")?.scrollIntoView({ behavior: "smooth" })
    }
    const pricingData = [
        {
            name: "Free",
            pricing: 0,
            features: ['Static sites only', '1 website', '500 MB SSD storage', 'Free SSL Certificate', 'Community support', 'No custom domain']
        },
        {
            name: "Pro plan",
            pricing: 19,
            mostPopular: true,
            features: ['Static & dynamic sites', 'Unlimited websites', '10 GB SSD storage', 'Free SSL Certificate', 'Free custom domain', 'Email support', 'Basic analytics']
        },
        {
            name: "Enterprise",
            pricing: 49,
            features: ['Static & dynamic sites', 'Unlimited websites', 'Unlimited SSD storage', 'Free SSL Certificate', 'Free custom domain', 'Priority 24/7 support']
        }
    ]

    return (
        <div>
            <style>
                {`
                    @import url("https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap");
                    *{
                    font-family: "Poppins", sans-serif;
                }`}
            </style>
            <div className='bg-[url("https://assets.prebuiltui.com/images/components/hero-section/hero-purlecyan-gradientimg.png")] bg-cover bg-center bg-no-repeat'>
                <Navbar />
                <div id='pricing-cards' className="flex flex-col items-center py-16 px-4">

                    <h1 className="text-3xl md:text-4xl text-center mb-3 text-neutral-800">Invest in Your Career.</h1>
                    <p className="text-neutral-600 text-center mb-8 text-sm">Unlock detailed resume insights, ATS compatibility checks, and<br className="hidden md:block" /> expert-level feedback with SkillSift’s flexible pricing plans.</p>

                    <div className="relative p-1 bg-white border border-gray-200 rounded-full inline-flex items-center mb-16 w-60">
                        <div className={`absolute -z-10 w-[calc(50%-4px)] h-[53px] rounded-full bg-linear-to-r from-green-700 to-green-600/70 transition-transform duration-300 ease-in-out pointer-events-none
                        ${isYearly ? 'translate-x-full' : 'translate-x-0'}`}
                        ></div>

                        <button
                            onClick={() => setIsYearly(false)}
                            className={`relative bg-white z-10 flex-1 py-2.5 cursor-pointer rounded-full text-sm font-medium text-center transition-colors duration-300
                        ${!isYearly ? 'text-green-500' : 'text-gray-500 hover:text-gray-900'}`}>
                            Monthly
                        </button>

                        <button
                            onClick={() => setIsYearly(true)}
                            className={`relative z-10 flex-1 py-2.5 cursor-pointer rounded-full text-sm font-medium text-center flex items-center justify-center gap-1 transition-colors duration-300
                        ${isYearly ? 'text-green-500' : 'text-gray-500 hover:text-gray-900'}`}>
                            Yearly
                            <span className='text-xs'>15% off</span>
                        </button>

                    </div>


                    {/* Pricing Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full items-end">

                        {pricingData.map((plan, index) => (
                            <div key={index} className={plan.mostPopular ? 'bg-linear-to-r from-green-600 to-green-300 rounded-3xl p-2 shadow-xl hover:shadow-lg transition-shadow' : ''}>
                                {plan.mostPopular && <p className='text-center text-white text-sm py-1.5'>Popular</p>}
                                <div key={index} className={`rounded-3xl p-6 bg-white ${!plan.mostPopular ? 'border border-neutral-200 hover:shadow-lg transition-shadow' : ''}`}>
                                    <h3 className="text-neutral-700 text-sm mb-6">
                                        {plan.name}
                                    </h3>
                                    <div className="flex items-baseline gap-1 mb-8">
                                        <span className="text-[28px] text-neutral-900">
                                            {isYearly ? `$${plan.pricing - Math.round(plan.pricing * 0.15)}` : `$${plan.pricing}`}
                                        </span>
                                        <span className="text-neutral-600 text-xs">/ month</span>
                                    </div>
                                    <ul className="space-y-4 mb-8">
                                        {plan.features.map((feature, i) => (
                                            <li key={i} className="flex items-center gap-3 text-sm text-neutral-600">
                                                <svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-check-icon lucide-circle-check"><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <button className="w-full cursor-pointer py-3 rounded-full bg-linear-to-r from-green-600 to-green-400/70 text-white text-sm hover:opacity-95 transition-opacity">
                                        Get started
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Payment logo Section */}
                    <div className='flex gap-2 mt-12 items-center justify-center'>
                        <p className='text-neutral-700 font-semibold text-sm'>We accept:</p>
                        <img src={stripe} alt="Stripe Logo" className='h-8' />
                        <img src={razorpay} alt="Razorpay Logo" className='h-8' />
                        <img src={mastercard} alt="Mastercard Logo" className='h-12 px-1 justify-center' />
                        <img src={gpay} alt="GPay Logo" className='h-10 justify-center' />
                        <img src={rupay} alt="Rupay Logo" className='h-8 ' />
                    </div>

                    {/* What You Get Section */}
                    <div className="mt-28 px-4">
                        <div className="max-w-6xl mx-auto text-center">
                            <h2 className="text-3xl md:text-4xl font-semibold text-neutral-800 mb-4">
                                What You Get With SkillSift
                            </h2>
                            <p className="text-neutral-600 text-sm md:text-base max-w-2xl mx-auto mb-14">
                                SkillSift gives you everything you need to make your resume ATS-friendly,
                                recruiter-ready, and impossible to ignore.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">

                                {/* Card 1 */}
                                <div className="bg-white rounded-2xl p-6 border border-neutral-200 hover:shadow-lg transition-shadow">
                                    <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-green-100 text-green-600 text-xl">
                                        📊
                                    </div>
                                    <h3 className="text-neutral-800 font-medium mb-2">
                                        ATS Compatibility Check
                                    </h3>
                                    <p className="text-sm text-neutral-600">
                                        See how well your resume performs with applicant tracking systems used by recruiters.
                                    </p>
                                </div>

                                {/* Card 2 */}
                                <div className="bg-white rounded-2xl p-6 border border-neutral-200 hover:shadow-lg transition-shadow">
                                    <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-green-100 text-green-600 text-xl">
                                        🧠
                                    </div>
                                    <h3 className="text-neutral-800 font-medium mb-2">
                                        Smart Resume Insights
                                    </h3>
                                    <p className="text-sm text-neutral-600">
                                        Get actionable suggestions to improve clarity, structure, and keyword usage.
                                    </p>
                                </div>

                                {/* Card 3 */}
                                <div className="bg-white rounded-2xl p-6 border border-neutral-200 hover:shadow-lg transition-shadow">
                                    <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-green-100 text-green-600 text-xl">
                                        ✍️
                                    </div>
                                    <h3 className="text-neutral-800 font-medium mb-2">
                                        Strong Content Feedback
                                    </h3>
                                    <p className="text-sm text-neutral-600">
                                        Identify weak statements and turn them into measurable, impact-driven achievements.
                                    </p>
                                </div>

                                {/* Card 4 */}
                                <div className="bg-white rounded-2xl p-6 border border-neutral-200 hover:shadow-lg transition-shadow">
                                    <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-green-100 text-green-600 text-xl">
                                        🎯
                                    </div>
                                    <h3 className="text-neutral-800 font-medium mb-2">
                                        Recruiter-Ready Formatting
                                    </h3>
                                    <p className="text-sm text-neutral-600">
                                        Ensure clean layout, proper headings, and formatting that recruiters love.
                                    </p>
                                </div>

                            </div>
                        </div>
                    </div>


                    {/* Feature Comparison Section */}
                    <div className="mt-32 px-4">
                        <div className="max-w-6xl mx-auto">
                            <h2 className="text-3xl md:text-4xl font-semibold text-neutral-800 text-center mb-4">
                                Compare Plans
                            </h2>
                            <p className="text-neutral-600 text-sm md:text-base text-center max-w-2xl mx-auto mb-14">
                                See what each plan offers and choose the one that best fits your career goals.
                            </p>

                            <div className="overflow-x-auto">
                                <table className="w-full border-collapse rounded-2xl overflow-hidden shadow-md bg-white">
                                    <thead className="bg-green-600 text-white">
                                        <tr>
                                            <th className="text-left p-4 font-medium">Features</th>
                                            <th className="p-4 font-medium text-center">Free</th>
                                            <th className="p-4 font-medium text-center">Pro</th>
                                            <th className="p-4 font-medium text-center">Enterprise</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {[
                                            ["Resume Score", true, true, true],
                                            ["ATS Compatibility Check", false, true, true],
                                            ["Keyword Optimization", false, true, true],
                                            ["Detailed Resume Report", false, true, true],
                                            ["Downloadable PDF Report", false, true, true],
                                            ["Resume History", false, false, true],
                                            ["Priority Support", false, false, true],
                                        ].map((row, index) => (
                                            <tr
                                                key={index}
                                                className="border-b border-neutral-200 last:border-none"
                                            >
                                                <td className="p-4 text-neutral-700 text-sm">
                                                    {row[0]}
                                                </td>

                                                {row.slice(1).map((value, i) => (
                                                    <td key={i} className="p-4 text-center">
                                                        {value ? (
                                                            <span className="text-green-600 text-lg">✔</span>
                                                        ) : (
                                                            <span className="text-neutral-400 text-lg">—</span>
                                                        )}
                                                    </td>
                                                ))}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>


                </div>
            </div>

            {/* Trust Security Section */}
            <section className="bg-white py-20 px-4">
                <div className="max-w-5xl mx-auto text-center">
                    <h2 className="text-3xl font-semibold text-neutral-800 mb-4">
                        Trust & Security
                    </h2>
                    <p className="text-neutral-600 mb-12 text-sm">
                        Your data is protected with industry-standard security practices.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                        <div className="p-6 border border-neutral-200 rounded-2xl shadow-sm hover:shadow-md transition">
                            <h3 className="font-medium text-neutral-800 mb-2">
                                🔒 Data Encryption
                            </h3>
                            <p className="text-sm text-neutral-600">
                                All resumes and personal data are encrypted securely.
                            </p>
                        </div>

                        <div className="p-6 border border-neutral-200 rounded-2xl shadow-sm hover:shadow-md transition">
                            <h3 className="font-medium text-neutral-800 mb-2">
                                🛡️ Privacy First
                            </h3>
                            <p className="text-sm text-neutral-600">
                                We never sell or share your data with third parties.
                            </p>
                        </div>

                        <div className="p-6 border border-neutral-200 rounded-2xl shadow-sm hover:shadow-md transition">
                            <h3 className="font-medium text-neutral-800 mb-2">
                                💳 Secure Payments
                            </h3>
                            <p className="text-sm text-neutral-600">
                                Payments are processed via trusted and secure gateways.
                            </p>
                        </div>

                    </div>
                </div>
            </section>
            {/* Pricing CTA Section */}
            <div className="w-full mx-2 md:mx-auto p-px rounded-2xl bg-gradient-to-r from-pink-600/20 to-green-500/30">
                <div className="flex flex-col items-center justify-center text-center py-12 md:py-16 rounded-[15px] bg-gradient-to-r from-[#f6def6] to-[#E7F2F9]">
                    <div className="flex items-center justify-center bg-white px-3 py-1.5 shadow gap-1 rounded-full text-xs">
                        <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2.503 10.06a3.3 3.3 0 0 0-.88 1.809 4.7 4.7 0 0 0-.067 1.03v.545h.75q.416-.002.825-.075a3.24 3.24 0 0 0 1.81-.882 1.65 1.65 0 0 0-.131-2.325 1.65 1.65 0 0 0-2.307-.103m1.632 1.621a2.1 2.1 0 0 1-1.182.563h-.206v-.207a2.1 2.1 0 0 1 .563-1.18.34.34 0 0 1 .225-.076.63.63 0 0 1 .44.206.506.506 0 0 1 .16.694m9.6-9.581a.853.853 0 0 0-.835-.835A8.2 8.2 0 0 0 6.816 3.28L5.288 5.062l-2.25-.468a.94.94 0 0 0-.863.253l-.637.637a.94.94 0 0 0-.263.76.94.94 0 0 0 .422.693l1.931 1.238.122.075 3 3.047.075.075 1.238 1.931a.94.94 0 0 0 .693.422h.104a.94.94 0 0 0 .656-.272l.637-.637a.94.94 0 0 0 .253-.863l-.468-2.24 1.725-1.482A8.24 8.24 0 0 0 13.735 2.1M2.915 5.765l1.238.263-.6.703-.937-.628zm5.982 6.657-.628-.938.703-.6.263 1.238zm1.978-5.053-3.45 2.943-2.737-2.737 2.943-3.45a6.98 6.98 0 0 1 4.932-1.688 7 7 0 0 1-1.688 4.932" fill="#16A34A" />
                            <path d="M10.434 6.216a1.116 1.116 0 0 0-.056-1.594 1.086 1.086 0 0 0-1.918.742 1.1 1.1 0 0 0 .38.786 1.125 1.125 0 0 0 1.594.066" fill="#16A34A" />
                        </svg>
                        <span className="bg-gradient-to-br from-green-600 to-green-400 bg-clip-text text-transparent font-medium">Trusted by Experts</span>
                    </div>
                    <h2 className="text-2xl md:text-4xl font-medium mt-2 leading-[1.2]">
                        Ready to Upgrade Your Resume?
                    </h2>
                    <p className="text-slate-500 mt-2 max-w-lg max-md:text-sm">Get instant resume insights, ATS compatibility checks, and actionable feedback with SkillSift.</p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button type="button" className="bg-gradient-to-br from-green-600 to-green-400 text-white text-sm px-5 py-2.5 rounded-xl font-medium mt-4 hover:scale-105 active:scale-95 transition-all duration-300">
                            Get Started Free
                        </button>
                        <button type="button"
                            onClick={handleViewPlans}
                            className="bg-gradient-to-br from-green-600 to-green-400 text-white text-sm px-5 py-2.5 rounded-xl font-medium mt-4 hover:scale-105 active:scale-95 transition-all duration-300">
                            View Pro Plans
                        </button>
                    </div>
                    <p className="text-xs mt-6 text-slate-600">
                        No credit card required • Cancel anytime
                    </p>
                </div>
            </div>
            <Footer />

        </div>
    )
}

export default Pricing

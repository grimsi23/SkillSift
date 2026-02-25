import React from 'react'
import FAQ from './FAQ'
import Footer from './Footer'
import ATS from '../../assets/ATS-vector1.png'
import Navbar from '../Navbar'

const Home = () => {

  return (
    <>
      <style>
        {`
                    @import url("https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap");
                    @import url("https://fonts.googleapis.com/css2?family=Ovo&display=swap");
                    * {
                        font-family: "Poppins", sans-serif;
                    }
                    h1 {
                        font-family: "Ovo", serif;
                    }
                `}
      </style>

      <section className='w-full relative min-h-screen bg-[url("https://assets.prebuiltui.com/images/components/hero-section/hero-purlecyan-gradientimg.png")] bg-cover bg-center bg-no-repeat px-4 pb-20'>
        <Navbar/>

        <div className='flex flex-col items-center justify-between mt-32'>
          <h1 className='text-neutral-800 text-4xl md:text-6xl/16 max-w-4xl text-center leading-tight'>Is your resume good enough?</h1>
          <p className='text-neutral-700 text-lg w-330 p-5 overflow-auto text-center'>SkillSift is a fast, easy-to-use tool that reviews your resume for clarity, structure, and presentation. It ensures your resume looks professional and ready to impress recruiters, helping you get noticed and land more interviews.</p>
          <div className='mt-10 w-full flex flex-col items-center justify-center'>
            <div className='bg-[white] rounded-2xl p-4 sm:p-6 w-full max-w-[590px] border-2 border-dashed border-green-600 rounded-lg text-center bg-green- hover:bg-green-50 transition-colors'>
              <label htmlFor='resume-upload' className='cursor-pointer block p-6 '>
                <p className='text-neutral-700 mb-2'>Drop your resume here or choose a file.</p>
                <p className='text-neutral-700 mb-4'>PDF & DOCX only. Max 2MB file size.</p>
                <button type="button" className='bg-green-500 text-white px-5 py-2 rounded font-semibold hover:scale-107 transition-transform duration-300 mb-4'
                >Upload Your Resume</button>
                <p className="text-gray-400 text-sm mt-2 flex items-center justify-center">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 11c0-2.21-1.79-4-4-4s-4 1.79-4 4 1.79 4 4 4 4-1.79 4-4zm0 0v10m0-10h6m-6 0H6" />
                  </svg>
                  Privacy guaranteed
                </p>
              </label>
              <input type="file" id="resume-upload" className="hidden" accept=".pdf,.docx" />
            </div>
          </div>

        </div>
        {/* Description */}
      <section className="relative mt-20 rounded-t-3xl px-10 py-20 min-h-[150vh]"  id="about-us">
        <div className='flex flex-col md:flex-row  bg-white rounded-lg p-20 m-20 '>
          {/* left part */}
          <div className='flex justify-center md:w-1/2 md:sticky md:top-24 self-start'>
            <img src={ATS} alt="ATS vector" className='max-w-md' />
          </div>
          {/* right part */}
          <div className='text-center md:w-1/2 md:text-left'>
            <p className='text-neutral-800 text-4xl font-semibold mb-6'>How SkillSift’s Resume Checker Works</p>
            <p className='text-neutral-700 text-lg mb-4'>
              SkillSift’s Resume Checker uses a two-layer evaluation system inspired by how Applicant Tracking Systems (ATS) and recruiters review resumes.
            </p>
            <p className='text-neutral-700 text-lg mb-8 font-md'>
              When applying for jobs, resumes are often scanned by ATS software before reaching a recruiter. These systems filter resumes based on structure, keywords, and relevance. SkillSift helps users optimize their resumes to improve visibility and readability during this screening process.
            </p>
            <p className='bg-green-100 rounded-full text-3xl px-7 py-7 w-10 h-10 flex items-center justify-center font-semibold text-green-500 mb-4'>1</p>
            <p className='text-neutral-800 font-lg text-2xl mb-4'>Resume Readability & Structure Analysis</p>
            <p className='text-neutral-700 text-lg mb-8'>
              SkillSift analyzes how much of your resume content can be correctly parsed and understood—similar to how an ATS reads resumes. Well-structured sections, proper formatting, and clear headings improve this score and ensure compatibility with most ATS platforms.
            </p>
            <p className='bg-green-100 rounded-full text-3xl px-7 py-7 w-10 h-10 flex items-center justify-center font-semibold text-green-500 mb-4'>2</p>
            <p className='text-neutral-800 font-lg text-2xl mb-4'>
              Content Quality & Achievement Evaluation
            </p>
            <p className='text-neutral-700 text-lg mb-8'>While ATS focuses on keywords, recruiters look for clarity, impact, and measurable results. SkillSift evaluates the presence of quantifiable achievements, relevant skills, and professionally written content to assess overall resume quality.</p>

          </div>
        </div>
      </section>
      {/* faq section */}
      <FAQ className='w-1/2'/>     
      </section>

      <Footer />
      
    </>
  )
}
export default Home;

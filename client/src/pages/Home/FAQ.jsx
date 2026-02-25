import React from 'react'

const FAQ = () => {

  const [openIndex, setOpenIndex] = React.useState(null);

  const faqs = [
    {
      question: "What is SkillSift?",
      answer: "SkillSift is an online resume analysis tool that evaluates your resume the way Applicant Tracking Systems (ATS) and recruiters do. It checks structure, readability, keywords, and content quality to help improve your chances of getting shortlisted for interviews.",
    },
    {
      question: "How do I check my resume score?",
      answer: "Simply upload your resume to SkillSift’s Resume Checker. After the analysis, you’ll see a detailed report with your score. The score reflects two things: how well your resume is parsed (like an ATS) and the overall quality of your content, including measurable achievements, clear formatting, and strong writing. This helps you understand both ATS compatibility and recruiter readability.",
    },
    {
      question: "How do I improve my resume score?",
      answer: "To improve your score, make your resume easy to read and parse by using clear formatting and relevant keywords. Focus on showcasing measurable achievements, using strong action words, and keeping your content error-free. This helps both ATS systems and recruiters understand your experience better, boosting your overall score.",
    },
    {
      question: "What is a good ATS score?",
      answer: "A good ATS score usually falls between 80–100%, indicating that your resume is well-parsed, includes relevant keywords, and is formatted for automated systems. Scores lower than 80% suggest your resume may need improvements in clarity, keywords, or structure to perform better with ATS and recruiters.",
    },
    {
      question:"What should I focus on when checking my resume?",
      answer:"When checking your resume, focus on making it ATS-friendly with clear formatting, standard headings, and relevant keywords. Highlight measurable achievements and use strong action words to show impact. Also, ensure your resume is well-structured, error-free, and easy for recruiters to read and understand.",
    },
  ];

  return (
    <div className='container mx-auto px-4'>
      <style>{`
                @import url('https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap');
            
                * {
                    font-family: 'Poppins', sans-serif;
                }
            `}</style>
      <div className="flex flex-col md:flex-row items-start justify-between gap-8 ">
        <img
          className="md:w-1/2 w-full rounded-xl h-auto"
          src="https://images.unsplash.com/photo-1555212697-194d092e3b8f?q=80&w=830&h=844&auto=format&fit=crop"
          alt=""
        />
        <div className='w-full md:w-1/2'>
          <p className="text-green-600 text-4xl font-semibold mb-4">FAQ's</p>
          <h1 className="text-3xl font-semibold">Looking for answer?</h1>
          <p className="text-sm text-slate-500 mt-2 pb-4">
            Have questions? Our FAQ section covers everything from ATS evaluation and resume scoring to data security and usage guidelines—so you can use SkillSift with confidence.
          </p>
          {faqs.map((faq, index) => (
            <div className="border-b border-slate-200 py-4 cursor-pointer" key={index} onClick={() => setOpenIndex(openIndex === index ? null : index)}>
              <div className="flex items-center justify-between">
                <h3 className="text-base font-medium">
                  {faq.question}
                </h3>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" className={`${openIndex === index ? "rotate-180" : ""} transition-all duration-500 ease-in-out`}>
                  <path d="m4.5 7.2 3.793 3.793a1 1 0 0 0 1.414 0L13.5 7.2" stroke="#1D293D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className={`text-sm text-slate-500 transition-all duration-500 ease-in-out max-w-md ${openIndex === index ? "opacity-100 max-h-[300px] translate-y-0 pt-4" : "opacity-0 max-h-0 -translate-y-2"}`} >
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FAQ

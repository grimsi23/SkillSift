import React from 'react'

export default function AnalysisResults({ analysis, onNewAnalysis }) {
  return (
    <div className='h-full flex items-center justify-center'>
      <div className="bg-white rounded-2xl shadow-sm p-10 max-w-2xl mx-auto text-center">

  {/* Score Section */}
  <div className="mb-8">
    <div className="bg-green-100 text-green-600 text-4xl font-semibold w-24 h-24 mx-auto rounded-full flex items-center justify-center mb-4">
      {analysis.score}
    </div>

    <h2 className="text-2xl font-semibold text-neutral-800">
      Resume Score
    </h2>

    <p className="text-neutral-600 mt-2">
      Your resume has been analyzed based on ATS compatibility and content quality.
    </p>
  </div>

  {/* Suggestions */}
  <div className="text-left mt-8">
    <h3 className="text-xl font-semibold text-neutral-800 mb-4">
      Improvement Suggestions
    </h3>

    <ul className="space-y-3">
      {analysis.suggestions.map((item, index) => (
        <li
          key={index}
          className="bg-green-50 text-neutral-700 px-4 py-3 rounded-xl"
        >
          {item}
        </li>
      ))}
    </ul>
  </div>

  {/* Button */}
  <button
    onClick={onNewAnalysis}
    className="mt-10 bg-green-500 text-white px-6 py-2 rounded-lg font-semibold hover:scale-105 transition-transform duration-300"
  >
    Analyze Another Resume
  </button>

</div>
    </div>
  );
}


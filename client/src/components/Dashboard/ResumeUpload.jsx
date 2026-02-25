import React from 'react'
import { useState } from "react";

export default function ResumeUpload({ userInfo, onAnalysisComplete }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      alert("Please upload a resume");
      return;
    }

    setLoading(true);

    // Simulate AI analysis
    setTimeout(() => {
      const fakeAnalysis = {
        score: 78,
        suggestions: [
          "Add more quantifiable achievements",
          "Improve summary section",
          "Add technical keywords",
        ],
        role: userInfo.role,
      };

      setLoading(false);
      onAnalysisComplete(fakeAnalysis);
    }, 2000);
  };

  return (
    <div className='h-full flex items-center justify-center'>
      <div className="p-6 bg-white rounded-xl shadow-md max-w-md mx-auto">
      <h2 className="text-xl font-semibold mb-4">
        Upload Your Resume
      </h2>

      <form onSubmit={handleUpload} className="space-y-4">

        <input
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) => setFile(e.target.files[0])}
          className="w-full cursor-pointer"
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded cursor-pointer"
        >
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>

      </form>
    </div>
    </div>
  );
}

import React from 'react'
import { useState } from "react";
import UserTypeForm from "./UserTypeForm";
import ResumeUpload from "./ResumeUpload";
import AnalysisResults from "./AnalysisResults";

export default function ResumeSection() {
  const [userInfo, setUserInfo] = useState(null);
  const [analysis, setAnalysis] = useState(null);

  if (!userInfo) {
    return <UserTypeForm onComplete={setUserInfo} />;
  }

  if (!analysis) {
    return (
      <ResumeUpload
        userInfo={userInfo}
        onAnalysisComplete={setAnalysis}
      />
    );
  }

  return (
    <AnalysisResults
      analysis={analysis}
      onNewAnalysis={() => {
        setAnalysis(null);
        setUserInfo(null);
      }}
    />
  );
}

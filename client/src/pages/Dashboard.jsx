import React, { useState } from 'react'
import Navbar from './Navbar';
import Sidebar from '../components/Dashboard/Sidebar';
import DashboardHome from '../components/Dashboard/DashboardHome';
import ResumeSection from '../components/Dashboard/ResumeSection';
import HistorySection from '../components/Dashboard/HistorySection';
import SubscriptionSection from '../components/Dashboard/SubscriptionSection';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState("home");

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <DashboardHome setActiveTab={setActiveTab} />;
      case "resume":
        return <ResumeSection />;
      case "history":
        return <HistorySection />;
      case "subscription":
        return <SubscriptionSection />;
      default:
        return <DashboardHome />;
    }
  };
  return (
    <>
      {/* NAVBAR WITH BACKGROUND */}
      <div className='w-full bg-[url("https://assets.prebuiltui.com/images/components/hero-section/hero-purlecyan-gradientimg.png")] bg-cover bg-center bg-no-repeat'>
        <Navbar />
      </div>

      {/* DASHBOARD BODY */}
      <div className="flex min-h-[calc(100vh-70px)] bg-gray-100">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <div className="flex-1 p-8">
          {renderContent()}
        </div>
      </div>
    </>
  )
}

export default Dashboard

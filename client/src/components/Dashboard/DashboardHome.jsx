import React from "react";

export default function DashboardHome({ setActiveTab }) {
  return (
    <section className="mt-20 px-6">

      {/* Heading */}
      <div className="text-center mb-16">
        <h1 className="text-neutral-800 text-4xl md:text-5xl font-semibold mb-4">
          Welcome Back 👋
        </h1>
        <p className="text-neutral-600 text-lg max-w-2xl mx-auto">
          Continue improving your resume and boost your chances of landing interviews.
        </p>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">

        <DashboardCard
          title="Analyze Resume"
          desc="Upload your resume and get instant ATS compatibility score."
          onClick={() => setActiveTab("resume")}
        />

        <DashboardCard
          title="View History"
          desc="Track and compare your previous resume performance reports."
          onClick={() => setActiveTab("history")}
        />

        <DashboardCard
          title="Upgrade to Pro"
          desc="Unlock advanced analysis, keyword insights, and unlimited scans."
          onClick={() => setActiveTab("subscription")}
          highlight
        />

      </div>
    </section>
  );
}

function DashboardCard({ title, desc, onClick, highlight }) {
  return (
    <div
      onClick={onClick}
      className={`p-8 rounded-2xl cursor-pointer transition-all duration-300 
        ${highlight
          ? "bg-green-500 text-white shadow-lg hover:scale-105"
          : "bg-white text-neutral-800 shadow-sm hover:shadow-md hover:bg-green-50"}
      `}
    >
      <h3 className="text-2xl font-semibold mb-4">
        {title}
      </h3>

      <p className={`${highlight ? "text-white/90" : "text-neutral-600"} text-lg`}>
        {desc}
      </p>
    </div>
  );
}

import React from 'react'

export default function SubscriptionSection() {
  const currentPlan = "Free"; // later from backend

  return (
    <div className="max-w-6xl mx-auto text-center">

  <h2 className="text-4xl font-semibold text-neutral-800 mb-12">
    Subscription Plans
  </h2>

  <div className="grid md:grid-cols-2 gap-10">

    {/* Free Plan */}
    <div className="bg-white rounded-2xl shadow-sm p-10 border hover:shadow-md transition">

      <h3 className="text-2xl font-semibold text-neutral-800 mb-6">
        Free
      </h3>

      <ul className="space-y-3 text-neutral-600 text-lg">
        <li>✔ Basic ATS Score</li>
        <li>✔ Limited Suggestions</li>
        <li className="text-neutral-400">✖ Job Description Match</li>
        <li className="text-neutral-400">✖ Detailed Keyword Report</li>
      </ul>

      {currentPlan === "Free" && (
        <p className="mt-8 text-green-600 font-semibold">
          Current Plan
        </p>
      )}
    </div>

    {/* Pro Plan */}
    <div className="bg-green-500 text-white rounded-2xl shadow-lg p-10 hover:scale-105 transition-transform duration-300">

      <h3 className="text-2xl font-semibold mb-6">
        Pro
      </h3>

      <ul className="space-y-3 text-lg">
        <li>✔ Advanced ATS Score</li>
        <li>✔ Keyword Gap Analysis</li>
        <li>✔ JD Matching</li>
        <li>✔ Unlimited Analyses</li>
      </ul>

      <button className="mt-8 bg-white text-green-600 px-6 py-2 rounded-lg font-semibold hover:opacity-90 transition">
        Upgrade Now
      </button>

    </div>

  </div>

</div>
  );
}


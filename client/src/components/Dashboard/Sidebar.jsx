import React from 'react'

const Sidebar = ({ activeTab, setActiveTab }) => {

    const menuItems = [
    { id: "home", label: "Dashboard" },
    { id: "resume", label: "Analyze Resume" },
    { id: "history", label: "History" },
    { id: "subscription", label: "Subscription" },
  ];

  return (
    <div className="w-64 bg-white/80 backdrop-blur-md rounded-2xl shadow-sm p-6">

  {/* Logo / Title */}
  <h2 className="text-2xl font-semibold text-neutral-800 mb-10">
    SkillSift
  </h2>

  {/* Menu */}
  <ul className="space-y-3">
    {menuItems.map((item) => (
      <li
        key={item.id}
        onClick={() => setActiveTab(item.id)}
        className={`cursor-pointer px-4 py-2.5 rounded-xl transition-all duration-300
          ${
            activeTab === item.id
              ? "bg-green-500 text-white shadow-sm"
              : "text-neutral-700 hover:bg-green-50"
          }`}
      >
        {item.label}
      </li>
    ))}
  </ul>

</div>
  )
}

export default Sidebar

import React from 'react'
import { useState } from "react";

export default function UserTypeForm({ onComplete }) {
  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!role || !experience) {
      alert("Please fill all fields");
      return;
    }

    onComplete({ role, experience });
  };

  return (
    <div className='h-full flex items-center justify-center object-cover'>
      <div className="p-8 bg-white rounded-2xl w-full shadow-md max-w-md mx-auto ">
      <h2 className="text-xl font-semibold mb-4">
        Tell us about yourself
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full p-2 border rounded cursor-pointer"
        >
          <option value="">Select Role</option>
          <option value="student">Student</option>
          <option value="fresher">Fresher</option>
          <option value="experienced">Experienced</option>
        </select>

        <input
          type="text"
          placeholder="Years of Experience"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          className="w-full p-2 border rounded cursor-pointer"
        />

        <button
          type="submit"
          className="w-full bg-green-600 text-white p-2 rounded cursor-pointer"
        >
          Continue
        </button>

      </form>
    </div>
    </div>
  );
}


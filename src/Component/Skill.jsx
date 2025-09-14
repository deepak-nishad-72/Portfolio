// src/pages/Skill.js
import React from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact } from "react-icons/fa";
import { TbBrandCpp } from "react-icons/tb";

const Skill = () => {
  const skills = [
    { id: 1, name: "HTML", icon: <FaHtml5 className="text-orange-600" /> },
    { id: 2, name: "CSS", icon: <FaCss3Alt className="text-blue-600" /> },
    { id: 3, name: "JavaScript", icon: <FaJs className="text-yellow-500" /> },
    { id: 4, name: "React", icon: <FaReact className="text-cyan-500" /> },
    { id: 5, name: "C++", icon: <TbBrandCpp className="text-blue-700" /> },
  ];

  return (
    <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-36">
      <h1 className="text-3xl font-bold mb-6 text-white">Skills</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {skills.map(({ id, name, icon }) => (
          <div
            key={id}
            className="flex flex-col items-center justify-center p-5 border rounded-xl shadow-md hover:shadow-lg  cursor-pointer transition"
          >
            <div className="text-5xl mb-2">{icon}</div>
            <h2 className="text-lg font-semibold text-white">{name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skill;

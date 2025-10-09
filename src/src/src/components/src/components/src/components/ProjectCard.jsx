import React from "react";

export default function ProjectCard({ title, description, link }) {
  return (
    <div className="bg-gray-900 p-6 rounded-2xl hover:bg-gray-800 transition-all shadow-md hover:shadow-indigo-500/30">
      <h3 className="text-xl font-bold mb-2 text-indigo-400">{title}</h3>
      <p className="text-gray-400 mb-4">{description}</p>
      <a href={link} className="text-indigo-400 hover:underline">View Project →</a>
    </div>
  );
}

import React from "react";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center p-6 bg-gray-900 sticky top-0 z-50 shadow-lg">
      <h1 className="text-2xl font-bold text-indigo-400">Vinayak Kumar</h1>
      <div className="space-x-6 text-gray-300">
        <a href="#about" className="hover:text-indigo-400">About</a>
        <a href="#skills" className="hover:text-indigo-400">Skills</a>
        <a href="#projects" className="hover:text-indigo-400">Projects</a>
        <a href="#contact" className="hover:text-indigo-400">Contact</a>
      </div>
    </nav>
  );
}

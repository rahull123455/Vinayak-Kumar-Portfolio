import React from "react";

export default function Section({ title, children, icon }) {
  return (
    <section id={title.toLowerCase()} className="space-y-6">
      <div className="flex items-center space-x-3">
        {icon}
        <h2 className="text-3xl font-semibold text-indigo-400">{title}</h2>
      </div>
      {children}
    </section>
  );
}

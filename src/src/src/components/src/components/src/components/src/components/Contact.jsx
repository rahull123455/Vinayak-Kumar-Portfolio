import React from "react";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="space-y-6">
      <h2 className="text-3xl font-semibold text-indigo-400">Contact</h2>
      <p className="text-gray-300 text-lg">
        I’m open to <b>internships</b>, <b>SDE roles</b>, and <b>Android/Full-Stack opportunities</b>.
      </p>
      <div className="space-y-3 text-gray-300">
        <div className="flex items-center space-x-3">
          <Mail className="text-indigo-400" /> 
          <span>coding7860vk@gmail.com</span>
        </div>
        <div className="flex items-center space-x-3">
          <Phone className="text-indigo-400" /> 
          <span>+91 9569368180</span>
        </div>
        <div className="flex items-center space-x-3">
          <MapPin className="text-indigo-400" /> 
          <span>Greater Noida, India</span>
        </div>
      </div>
    </section>
  );
}

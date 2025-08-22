import React from "react";
import { EnvelopeIcon, UserIcon, PencilSquareIcon } from "@heroicons/react/24/outline";

const EmailForm = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Form submitted!"); // Replace with real API call
  };

  return (
    <div className="max-w-5xl mx-auto bg-gradient-to-r from-white via-slate-50 to-gray-100 shadow-xl p-8 border-gray-200">
      {/* Header */}
      <div className="flex items-center mb-6">
        <EnvelopeIcon className="w-9 h-9 text-teal-600 mr-3 " />
        <h2 className="font-extrabold text-3xl bg-gradient-to-r from-teal-600 to-cyan-500 bg-clip-text text-transparent">
          Send an E-mail
        </h2>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {/* Name & Email */}
<div className="flex flex-col md:flex-row gap-4">
  {/* Name */}
  <div className="relative flex-1">
    <UserIcon className="w-8 h-8 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
    <input
      type="text"
      placeholder="Name"
      className="w-full pl-12 pr-4 py-4 text-lg rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white shadow-sm hover:shadow-md transition"
    />
  </div>

  {/* Email */}
  <div className="relative flex-1">
    <EnvelopeIcon className="w-8 h-8 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
    <input
      type="email"
      placeholder="Email"
      className="w-full pl-12 pr-4 py-4 text-lg rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white shadow-sm hover:shadow-md transition"
    />
  </div>
</div>


        

        {/* Message */}
        <div className="relative">
          <PencilSquareIcon className="w-5 h-5 absolute left-3 top-4 text-gray-400" />
          <textarea
            placeholder="Your Message"
            rows={6}
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 bg-white shadow-sm hover:shadow-md transition resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-gradient-to-r from-teal-600 to-cyan-500 text-white font-bold text-lg px-6 py-3 rounded-xl hover:from-teal-700 hover:to-cyan-600 shadow-lg transform hover:scale-105 transition duration-300"
        >
          Send Message
        </button>
      </form>
    </div>
  );
};

export default EmailForm;

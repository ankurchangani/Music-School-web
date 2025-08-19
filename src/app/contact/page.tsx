"use client";

import React from "react";
import { Spotlight } from "@/components/ui/Spotlight";
const page = () => {
  return (
    <div className="relative min-h-screen bg-black text-white overflow-hidden">
      {/* Contact Form Section */}
      <Spotlight className="-top-40 left-0 md:-top-20 md:left-60" fill="#A9B5DF" />
      <div className="min-h-screen flex justify-center items-start pt-36 pb-12 px-4">
        <div className="w-full max-w-2xl bg-white/10 backdrop-blur-md rounded-2xl shadow-xl p-10 space-y-6">
          <h1 className="text-4xl sm:text-5xl font-extrabold text-center text-white">Contact Us</h1>

          <form className="space-y-5">
            <div>
              <label className="block text-base font-medium text-gray-300 mb-1">Email address</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-3 text-lg rounded-lg bg-gray-900 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-base font-medium text-gray-300 mb-1">Your Message</label>
              <textarea
                rows={6}
                placeholder="Type your message here..."
                className="w-full px-4 py-3 text-lg rounded-lg bg-gray-900 text-white border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="text-center pt-4">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white text-lg font-semibold py-3 px-8 rounded-lg transition duration-300"
              >
                Send Message
              </button>
            </div>
          </form>

          <p className="text-center text-gray-400 text-base pt-6">
            Mukko — We’ll get back to you as soon as possible!
          </p>
        </div>
      </div>
    </div>
  );
};

export default page;

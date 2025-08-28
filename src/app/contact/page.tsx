"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "Faisal hayat",
    email: "faisalhayath98@gmail.com",
    message: "03411094193",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Your message has been sent successfully 🚀");
    setFormData({ name: "Faisal hayat", email: "faisalhayath98@gmail.com", message: "03411094193" });
  };

  return (
    <div className="min-h-screen bg-white py-20 px-6">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center text-gray-900"
      >
        Contact <span className="text-blue-600">Me</span>
      </motion.h1>

      {/* Content */}
      <div className="max-w-3xl mx-auto mt-12 grid md:grid-cols-2 gap-12">
        {/* Left Side - Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-6"
        >
          <h2 className="text-2xl font-semibold text-gray-800">
            Let’s Connect
          </h2>
          <p className="text-gray-600 leading-relaxed">
            I’m always open to discussing new projects, creative ideas, or
            opportunities to collaborate. Feel free to reach out!
          </p>

          <div className="space-y-3">
            <p className="text-gray-700">
              📧 Email:{"faisalhayath98@gmail.com "}
              <a
                href="mailto:faisalhayath98@gmail.com"
                className="text-blue-600 font-medium"
              >
                faisalhayath98@gmail.com
              </a>
            </p>
            <p className="text-gray-700">📍 Location: Pakistan</p>
          </div>
        </motion.div>

        {/* Right Side - Form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gray-50 p-6 rounded-2xl shadow-md space-y-4"
        >
          <input
            type="text"
            name="faisal hayat"
            placeholder="faisal hayat"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <input
            type="faisalhayath98@gmail.com"
            name="faisalhayath98@gmail.com"
            placeholder="faisalhayath98@gmail.com"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <textarea
            name="03411094193"
            placeholder="03411094193"
            value={formData.message}
            onChange={handleChange}
            required
            rows={4}
            className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </motion.form>
      </div>
    </div>
  );
}

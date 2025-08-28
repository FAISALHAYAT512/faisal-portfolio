"use client";

import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-24 px-6 bg-gradient-to-b from-gray-50 to-white">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-6xl font-bold"
        >
          Hi, I'm <span className="text-blue-600">Faisal Hayat</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-4 text-lg md:text-2xl text-gray-600"
        >
          AI Automation Expert
        </motion.p>

        <div className="mt-8 flex gap-4">
          <a
            href="/contact"
            className="px-6 py-3 rounded-2xl bg-blue-600 text-white font-medium shadow hover:bg-blue-700 transition"
          >
            Get Started Today
          </a>
          <a
            href="/projects"
            className="px-6 py-3 rounded-2xl border border-blue-600 text-blue-600 font-medium hover:bg-blue-50 transition"
          >
            View My Work
          </a>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6 py-16 px-6 bg-gray-50 text-center">
        {[
          ["50+", "Projects Completed"],
          ["5+", "Years Experience"],
          ["100%", "Client Satisfaction"],
          ["24/7", "Support Available"],
        ].map(([value, label], idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2, duration: 0.5 }}
            className="bg-white rounded-2xl shadow p-6"
          >
            <h3 className="text-3xl font-bold text-blue-600">{value}</h3>
            <p className="mt-2 text-gray-700">{label}</p>
          </motion.div>
        ))}
      </section>

      {/* Services Section */}
      <section className="py-20 px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          My <span className="text-blue-600">Services</span>
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {[
            ["RAG Systems", "Custom Retrieval-Augmented Generation solutions."],
            ["AI Chatbots", "Smart bots for customer support & sales."],
            ["Workflow Automation", "Automating tasks to save time & cost."],
            ["E-commerce Integration", "AI-powered online store solutions."],
          ].map(([title, desc], idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-blue-600">{title}</h3>
              <p className="mt-3 text-gray-600">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Why Choose Me */}
      <section className="py-20 px-6 bg-gray-50">
        <h2 className="text-3xl md:text-4xl font-bold text-center">
          Why <span className="text-blue-600">Choose Me?</span>
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {[
            "Proven Track Record",
            "Cutting-Edge Technology",
            "Custom Solutions",
            "Ongoing Support",
            "Fast Implementation",
            "ROI Focused",
          ].map((point, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
              className="bg-white rounded-2xl shadow p-6 text-center hover:shadow-lg transition"
            >
              <p className="font-medium text-gray-700">{point}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

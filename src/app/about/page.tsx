"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white py-20 px-6">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center text-gray-900"
      >
        About <span className="text-blue-600">Me</span>
      </motion.h1>

      {/* Content */}
      <div className="max-w-4xl mx-auto mt-12 grid md:grid-cols-2 gap-10 items-center">
        {/* Left: Image */}
        <motion.img
          src="faisal.jpg" 
          alt="Profile"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-2xl shadow-lg w-full h-auto object-cover"
        />

        {/* Right: Text */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Hi, I'm <span className="text-blue-600">Faisal hayat</span>
          </h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            I am an AI Automation Expert with over 2 years of experience in
            building intelligent systems and delivering cutting-edge solutions.
            My expertise spans across RAG systems, workflow automation, AI
            chatbots, and e-commerce integrations. I am passionate about
            leveraging artificial intelligence to create impactful solutions for
            businesses around the world.
          </p>

          {/* Skills Section */}
          <h3 className="text-xl font-semibold text-gray-800 mb-3">
            Key Skills
          </h3>
          <ul className="grid grid-cols-2 gap-3 text-gray-700">
            <li className="bg-gray-100 px-4 py-2 rounded-xl">AI Automation</li>
            <li className="bg-gray-100 px-4 py-2 rounded-xl">RAG Systems</li>
            <li className="bg-gray-100 px-4 py-2 rounded-xl">Chatbot Dev</li>
            <li className="bg-gray-100 px-4 py-2 rounded-xl">Workflow Automation</li>
            <li className="bg-gray-100 px-4 py-2 rounded-xl">Next.js</li>
            <li className="bg-gray-100 px-4 py-2 rounded-xl">Tailwind CSS</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}

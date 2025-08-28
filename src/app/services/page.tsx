"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "RAG Systems",
    desc: "Custom Retrieval-Augmented Generation systems designed for advanced knowledge search and AI-powered solutions.",
  },
  {
    title: "AI Chatbots",
    desc: "Conversational AI chatbots tailored for businesses to handle customer queries and sales 24/7.",
  },
  {
    title: "Workflow Automation",
    desc: "Automating repetitive tasks, processes, and workflows to save time and operational costs.",
  },
  {
    title: "E-commerce Integration",
    desc: "AI solutions for online stores, including product recommendations and customer engagement tools.",
  },
];

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white py-20 px-6">
      {/* Page Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center text-gray-900"
      >
        My <span className="text-blue-600">Services</span>
      </motion.h1>
      <p className="text-center text-gray-600 mt-4 max-w-2xl mx-auto">
        Here’s a look at the professional services I offer to help businesses
        grow with the power of AI and automation.
      </p>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
        {services.map((service, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
            className="bg-gray-50 rounded-2xl shadow hover:shadow-lg transition p-6 text-center"
          >
            <h3 className="text-xl font-semibold text-blue-600">
              {service.title}
            </h3>
            <p className="mt-3 text-gray-600">{service.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

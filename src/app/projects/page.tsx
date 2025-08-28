"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio built with Next.js, TailwindCSS, and Framer Motion.",
    link: "https://yourportfolio.com",
  },
  {
    title: "E-Commerce Store",
    description:
      "An online shop with product listings, cart, and checkout functionality.",
    link: "https://yourecommerce.com",
  },
  {
    title: "Blog Platform",
    description:
      "A modern blog platform with markdown support and SEO optimization.",
    link: "https://yourblog.com",
  },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-white py-20 px-6">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold text-center text-gray-900"
      >
        My <span className="text-blue-600">Projects</span>
      </motion.h1>

      {/* Projects Grid */}
      <div className="max-w-6xl mx-auto mt-12 grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="bg-gray-50 p-6 rounded-2xl shadow-md hover:shadow-lg transition"
          >
            <h2 className="text-2xl font-semibold text-gray-800">
              {project.title}
            </h2>
            <p className="text-gray-600 mt-3">{project.description}</p>
            <a
              href={project.link}
              target="_blank"
              className="inline-block mt-4 text-blue-600 hover:text-blue-700 font-medium"
            >
              View Project →
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

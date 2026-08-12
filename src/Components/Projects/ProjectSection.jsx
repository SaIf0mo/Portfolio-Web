import { useState } from "react";
import "../../index.css";
import { FaLink } from "react-icons/fa";
import { BsGithub } from "react-icons/bs";
import { FaRightLong } from "react-icons/fa6";
import { motion ,AnimatePresence} from "framer-motion";

export default function ProjectSection() {
  const [activeCategory, setActiveCategory] = useState("all");

  const projects = [
    {
      id: 1,
      name: "E-Commerce Website",
      category: "react",
      image:
        "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=500", // صور ديمو مؤقتة
      desc: "A fully responsive e-commerce platform built with React.js, Tailwind CSS, and Material UI for dynamic components.",
    },
    {
      id: 2,
      name: "Social Media Dashboard",
      category: "js",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=500",
      desc: "An interactive dashboard leveraging pure JavaScript and advanced DOM manipulation with Tailwind animations.",
    },
    {
      id: 3,
      name: "Wa3ye Platform",
      category: "mern",
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=500",
      desc: "A full-stack MERN application utilizing Node.js, Express, MongoDB, and React for seamless full-stack state control.",
    },
    {
      id: 4,
      name: "Premium Portfolio Template",
      category: "html-css",
      image:
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=500",
      desc: "A pixel-perfect responsive landing page focusing heavily on advanced CSS grid layouts and native transitions.",
    },
    {
      id: 5,
      name: "Premium Portfolio Template",
      category: "html-css",
      image:
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=500",
      desc: "A pixel-perfect responsive landing page focusing heavily on advanced CSS grid layouts and native transitions.",
    },
    {
      id: 6,
      name: "Premium Portfolio Template",
      category: "html-css",
      image:
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=500",
      desc: "A pixel-perfect responsive landing page focusing heavily on advanced CSS grid layouts and native transitions.",
    },
    {
      id: 7,
      name: "Premium Portfolio Template",
      category: "html-css",
      image:
        "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=500",
      desc: "A pixel-perfect responsive landing page focusing heavily on advanced CSS grid layouts and native transitions.",
    },
  ];

  const filteredprojects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <main className="mt-12 md:mt-22 flex flex-col md:flex-row items-center sm:items-start gap-6">
      {/* left Section */}
      <div className="filter flex flex-row flex-wrap md:flex-col items-center justify-center gap-4 shadow">
        <button
          className={`${activeCategory === "all" ? "active" : ""}`}
          onClick={() => setActiveCategory("all")}
        >
          All Projects
        </button>
        <button
          className={`${activeCategory === "html-css" ? "active" : ""}`}
          onClick={() => setActiveCategory("html-css")}
        >
          HTML & CSS
        </button>
        <button
          className={`${activeCategory === "js" ? "active" : ""}`}
          onClick={() => setActiveCategory("js")}
        >
          JavaScript
        </button>
        <button
          className={`${activeCategory === "react" ? "active" : ""}`}
          onClick={() => setActiveCategory("react")}
        >
          React.js & MUI
        </button>
        <button
          className={`${activeCategory === "mern" ? "active" : ""}`}
          onClick={() => setActiveCategory(`mern`)}
        >
          MERN Stack
        </button>
      </div>
      {/* right Section */}
      <section className="h-[550px] overflow-y-auto scrollbar-none">
          <AnimatePresence>
        <div className="grid gap-3 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          
          {filteredprojects.map((project, id) => (
            <motion.section
              layout 
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 ,type:"spring", stiffness: 100,damping: 8}}
              key={id}
              className="rounded overflow-hidden shadow border border-border space-y-3.5 hover:border-blue hover:scale-101 hover:rotate-1 transition-all"
            >
              <img
                src={project.image}
                alt=""
                className="h-42 w-full object-cover"
              />

              <h1 className="font-bold text-2xl text-txt px-3">
                {project.name}
              </h1>

              <p className="text-sub px-2">{project.desc}</p>

              <div className="flex items-center justify-between px-3 mb-2">
                <div className="flex items-center gap-3">
                  <FaLink className="text-sub hover:text-txt cursor-pointer" />
                  <BsGithub className="text-sub hover:text-txt cursor-pointer" />
                </div>

                <a
                  className="flex items-center gap-1 text-sub hover:text-blue"
                  href=""
                >
                  <p>More</p>
                  <FaRightLong className="self-center" />
                </a>
              </div>
            </motion.section>
          ))}
        </div>
          </AnimatePresence>
      </section>
    </main>
  );
}

import { useState } from "react";
import "../../index.css";
import { FaLink } from "react-icons/fa";
import { BsGithub } from "react-icons/bs";
import { FaRightLong } from "react-icons/fa6";

export default function ProjectsSection() {
  // الـ State المسؤولة عن الفئة النشطة حالياً
  const [activeCategory, setActiveCategory] = useState("all");

  // 1. تحديث بيانات المشاريع لتطابق الفئات (Categories) الخاصة بالـ Buttons الحقيقية
  const projects = [
    { 
      id: 1, 
      name: "E-Commerce Website", 
      category: "react", 
      image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=500", // صور ديمو مؤقتة
      desc: "A fully responsive e-commerce platform built with React.js, Tailwind CSS, and Material UI for dynamic components."
    },
    { 
      id: 2, 
      name: "Social Media Dashboard", 
      category: "js", 
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=500",
      desc: "An interactive dashboard leveraging pure JavaScript and advanced DOM manipulation with Tailwind animations."
    },
    { 
      id: 3, 
      name: "Wa3ye Platform", 
      category: "mern", 
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=500",
      desc: "A full-stack MERN application utilizing Node.js, Express, MongoDB, and React for seamless full-stack state control."
    },
    { 
      id: 4, 
      name: "Premium Portfolio Template", 
      category: "html-css", 
      image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=500",
      desc: "A pixel-perfect responsive landing page focusing heavily on advanced CSS grid layouts and native transitions."
    },
  ];

  // تصفية المشاريع بناءً على الفئة النشطة
  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <main className="mt-12 md:mt-22 flex flex-col md:flex-row items-start gap-8">
      
      {/* Left Section: أزرار التحكم بالتصفية */}
      {/* قمنا بتعديل الـ Layout هنا ليكون مرن ومتناسق (أفقي في الموبايل ورأسي في الشاشات الكبيرة) */}
      <div className="filter flex flex-row flex-wrap md:flex-col items-stretch justify-center gap-3 w-full md:w-60 p-2 bg-bg2/40 border border-border/50 rounded-xl shadow-sm">
        
        {/* زر عرض الكل */}
        <button 
          onClick={() => setActiveCategory("all")}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all text-center md:text-left ${
            activeCategory === "all" 
              ? "bg-blue text-white shadow-md shadow-blue/20" 
              : "text-sub hover:text-txt hover:bg-sub/5"
          }`}
        >
          All Projects
        </button>

        {/* زر HTML & CSS */}
        <button 
          onClick={() => setActiveCategory("html-css")}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all text-center md:text-left ${
            activeCategory === "html-css" 
              ? "bg-blue text-white shadow-md shadow-blue/20" 
              : "text-sub hover:text-txt hover:bg-sub/5"
          }`}
        >
          HTML & CSS
        </button>

        {/* زر JavaScript */}
        <button 
          onClick={() => setActiveCategory("js")}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all text-center md:text-left ${
            activeCategory === "js" 
              ? "bg-blue text-white shadow-md shadow-blue/20" 
              : "text-sub hover:text-txt hover:bg-sub/5"
          }`}
        >
          JavaScript
        </button>

        {/* زر React.js & MUI */}
        <button 
          onClick={() => setActiveCategory("react")}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all text-center md:text-left ${
            activeCategory === "react" 
              ? "bg-blue text-white shadow-md shadow-blue/20" 
              : "text-sub hover:text-txt hover:bg-sub/5"
          }`}
        >
          React.js & MUI
        </button>

        {/* زر MERN Stack */}
        <button 
          onClick={() => setActiveCategory("mern")}
          className={`px-4 py-2 text-sm font-medium rounded-lg transition-all text-center md:text-left ${
            activeCategory === "mern" 
              ? "bg-blue text-white shadow-md shadow-blue/20" 
              : "text-sub hover:text-txt hover:bg-sub/5"
          }`}
        >
          MERN Stack
        </button>
      </div>

      {/* Right Section: عرض الكروت المفلترة فقط */}
      <section className="flex-1 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 w-full">
        {filteredProjects.map((project) => (
          <section 
            key={project.id} 
            className="rounded-2xl overflow-hidden shadow-sm border border-border/70 bg-bg2/20 hover:shadow-md hover:border-border transition-all duration-300 flex flex-col justify-between group"
          >
            {/* غلاف المشروع */}
            <div className="overflow-hidden aspect-video relative bg-sub/5">
              <img 
                src={project.image} 
                alt={project.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
            </div>

            {/* تفاصيل الكارت */}
            <div className="p-4 flex flex-col flex-1 justify-between">
              <div>
                <h4 className="text-txt font-bold text-lg mb-2">{project.name}</h4>
                <p className="text-sub text-sm line-clamp-3 leading-relaxed mb-4">
                  {project.desc}
                </p>
              </div>

              {/* أزرار الروابط والتوجيه */}
              <div className="flex items-center justify-between pt-2 border-t border-border/40">
                <div className="flex items-center gap-4 text-xl">
                  <a href="#" className="text-sub hover:text-blue transition-colors" title="Live Preview">
                    <FaLink />
                  </a>
                  <a href="#" className="text-sub hover:text-blue transition-colors" title="GitHub Repository">
                    <BsGithub />
                  </a>
                </div>
                <a 
                  className="flex items-center gap-1.5 text-sm font-semibold text-blue hover:gap-2.5 transition-all" 
                  href="#"
                >
                  <span>More</span>
                  <FaRightLong className="text-xs" />
                </a>
              </div>
            </div>

          </section>
        ))}
      </section>

    </main>
  );
}
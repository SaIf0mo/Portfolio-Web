import "../index.css";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import { RiTailwindCssFill, RiNextjsFill } from "react-icons/ri";

const Marquee = () => {
  const techs = [
    {
      name: "Next.js",
      icon: <RiNextjsFill className="hover:text-bg transition-colors" />,
    },
    {
      name: "React",
      icon: <FaReact className="hover:text-[#61DAFB] transition-colors" />,
    },
    {
      name: "JavaScript",
      icon: <FaJsSquare className="hover:text-[#F7DF1E] transition-colors" />,
    },
    {
      name: "Tailwind CSS",
      icon: (
        <RiTailwindCssFill className="hover:text-[#06B6D4] transition-colors" />
      ),
    },
    {
      name: "HTML5",
      icon: <FaHtml5 className="hover:text-[#E34F26] transition-colors" />,
    },
    {
      name: "CSS3",
      icon: <FaCss3Alt className="hover:text-[#1572B6] transition-colors" />,
    },
    {
      name: "Git",
      icon: <FaGitAlt className="hover:text-[#F05032] transition-colors" />,
    },
    {
      name: "GitHub",
      icon: <FaGithub className="hover:text-txt transition-colors" />,
    },
  ];

  return (
    <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] py-6 bg-bg2/30 border-y border-border/60 overflow-hidden my-10 select-none shadow-2xl">
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-bgHeader to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-bgHeader to-transparent z-10 pointer-events-none" />
      <div className="flex w-max gap-16 items-center group">
        <div className="flex gap-16 items-center animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused]">
          {techs.map((tech, index) => (
            <div
              key={`tech-1-${index}`}
              className="flex items-center gap-3 text-sub/60 hover:text-txt text-xl md:text-2xl font-medium tracking-wide transition-all duration-300 cursor-pointer"
            >
              <span className="text-2xl md:text-3xl">{tech.icon}</span>
              <span className="font-mono">{tech.name}</span>
            </div>
          ))}
        </div>
        <div
          className="flex gap-16 items-center animate-marquee whitespace-nowrap group-hover:[animation-play-state:paused]"
          aria-hidden="flash"
        >
          {techs.map((tech, index) => (
            <div
              key={`tech-2-${index}`}
              className="flex items-center gap-3 text-sub/60 hover:text-txt text-xl md:text-2xl font-medium tracking-wide transition-all duration-300 cursor-pointer"
            >
              <span className="text-2xl md:text-3xl">{tech.icon}</span>
              <span className="font-mono">{tech.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Marquee;

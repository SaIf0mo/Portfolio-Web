import { BadgeCheck } from "lucide-react";
import { SlSocialLinkedin, SlSocialInstagram } from "react-icons/sl";
import { BsTwitterX } from "react-icons/bs";
import { FaWhatsapp, FaGithub } from "react-icons/fa";
import DevAnimation from "../assets/Animation.json";
import { DotLottiePlayer } from "@dotlottie/react-player";
import "@dotlottie/react-player/dist/index.css";

import Me from "/me .png";

const Hero = () => {
  return (
    <section className="mb-10 md:my-22 flex flex-col-reverse md:flex-row items-center md:gap-7">
      {/* Left section */}
      <div className="flex-2">
        <div className="flex items-center">
          <img
            src={Me}
            alt="my Face image"
            className="h-24 w-24 border-4 rounded-full border-border shadow-2xl"
          />
          <span className="self-end -ml-6 -mt-0.5 h-6 w-6 rounded-full bg-white flex items-center justify-center">
            <BadgeCheck className="text-blue-500" />
          </span>
          <h2 className="ml-5 text-xl md:text-3xl text-txt font-bold">
            Dev Saif <span className="text-blue">Mohamed</span>
          </h2>
        </div>
        <h1 className="mt-6 font-bold text-3xl md:text-5xl text-txt">
          Frontend Engineer | Crafting Seamless Digital Experiences
        </h1>
        <h3 className="mt-2  font-mono text-2xl md:text-3xl text-sub">
          <span className="text-blue font-semibold">Building Responsive</span>,
          High-Performance Web Applications
        </h3>
        <p className="mt-5 text-sub">
          I am a software developer with a passion for creating innovative
          solutions. I have experience in web development, mobile app
          development, and software engineering. I am always eager to learn new
          technologies and improve my skills.{" "}
        </p>
        {/* Social-Icons */}
        <div className="flex items-center gap-4 mt-5 text-txt text-2xl">
          <a
            href="https://x.com/SaifAlDev"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue hover:scale-110 transition-all duration-300"
            title="X (Twitter)"
          >
            <BsTwitterX />
          </a>
          <a
            href="https://www.linkedin.com/in/saif-mohamed-235759333/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue hover:scale-110 transition-all duration-300"
            title="LinkedIn"
          >
            <SlSocialLinkedin />
          </a>
          <a
            href="https://github.com/SaIf0mo"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue hover:scale-110 transition-all duration-300"
            title="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.instagram.com/saifeleslam11/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue hover:scale-110 transition-all duration-300"
            title="Instagram"
          >
            <SlSocialInstagram />
          </a>
          <a
            href="https://wa.me/201550535643"
            target="_blank"
            rel="noreferrer"
            className="hover:text-blue hover:scale-110 transition-all duration-300"
            title="WhatsApp"
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>
      {/* Right section */}
      <div className="flex-1 w-full max-w-[450px] aspect-square">
        <DotLottiePlayer
          loop
          autoplay
          src={DevAnimation}
          style={{
            width: "100%",
            height: "100%",
            position: "relative",
            top: 0,
            left: 0,
            zIndex: 0,
          }}
        />
      </div>
    </section>
  );
};

export default Hero;

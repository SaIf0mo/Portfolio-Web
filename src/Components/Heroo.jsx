import { BadgeCheck } from "lucide-react";
import { SlSocialLinkedin, SlSocialInstagram } from "react-icons/sl";
import { BsTwitterX } from "react-icons/bs"; // أيقونة X من مكتبة Bootstrap Icons
import {  FaWhatsapp, FaGithub } from "react-icons/fa";

// 1. استيراد مشغل Lottie بعد ما حملنا المكتبة بنجاح
import { DotLottiePlayer } from "@dotlottie/react-player";
import "@dotlottie/react-player/dist/index.css"; 

// 2. استيراد ملف الـ JSON الخاص بالأنيميشن
import DevAnimationData from "../assets/Animation.json"; 

import Me from "/me .png";

const Hero = () => {
  return (
    // الـ Section متجاوب بالكامل (flex-col في الموبايل و flex-row في الشاشات الكبيرة)
    <section className="my-12 md:my-22 flex flex-col-reverse md:flex-row items-center gap-10 md:gap-7 justify-between">
      
      {/* Left section: النصوص والروابط */}
      <div className="flex-1 w-full order-2 md:order-1">
        
        {/* صف الصورة الشخصية والاسم والـ Badge */}
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={Me}
              alt="Saif Mohamed"
              className="h-20 w-20 md:h-24 md:w-24 border-4 rounded-full border-border object-cover"
            />
            <span className="absolute bottom-1 right-1 bg-white rounded-full p-0.5 shadow-sm">
              <BadgeCheck className="text-blue-500 w-5 h-5 md:w-6 md:h-6" />
            </span>
          </div>
          <h2 className="text-2xl md:text-3xl text-txt font-bold">
            Dev Saif <span className="text-blue">Mohamed</span>
          </h2>
        </div>

        {/* العنوان الرئيسي الاحترافي فوق البرجراف */}
        <h1 className="mt-6 font-bold text-3xl md:text-5xl text-txt leading-tight">
          Frontend Engineer | Crafting Seamless Digital Experiences
        </h1>
        
        {/* العنوان الفرعي */}
        <h3 className="mt-3 font-mono text-xl md:text-2xl text-sub leading-relaxed">
          <span className="text-blue font-semibold">Building Responsive</span>,{" "}
          High-Performance Web Applications
        </h3>
        
        {/* البرجراف التعريفي */}
        <p className="mt-5 text-sub text-base md:text-lg max-w-xl leading-relaxed">
          I am a software developer with a passion for creating innovative
          solutions. I have experience in web development, mobile app
          development, and software engineering. I am always eager to learn new
          technologies and improve my skills.
        </p>
        
        {/* أزرار السوشيال ميديا باستخدام Anchor tags عادية ومفعلة بالكامل بالروابط الخارجية */}
        <div className="social-icons flex items-center gap-5 mt-6 text-txt text-2xl">
          
          {/* X (Twitter) */}
          <a 
            href="https://x.com/SaifAlDev" 
            target="_blank" 
            rel="noreferrer"
            className="hover:text-blue hover:scale-110 transition-all duration-300"
            title="X (Twitter)"
          >
            <BsTwitterX />
          </a>

          {/* LinkedIn */}
          <a 
            href="https://www.linkedin.com/in/saif-mohamed-235759333/" 
            target="_blank" 
            rel="noreferrer"
            className="hover:text-blue hover:scale-110 transition-all duration-300"
            title="LinkedIn"
          >
            <SlSocialLinkedin />
          </a>

          {/* GitHub */}
          <a 
            href="https://github.com/SaIf0mo" 
            target="_blank" 
            rel="noreferrer"
            className="hover:text-blue hover:scale-110 transition-all duration-300"
            title="GitHub"
          >
            <FaGithub />
          </a>

          {/* Instagram */}
          <a 
            href="https://www.instagram.com/saifeleslam11/" 
            target="_blank" 
            rel="noreferrer"
            className="hover:text-blue hover:scale-110 transition-all duration-300"
            title="Instagram"
          >
            <SlSocialInstagram />
          </a>

          {/* WhatsApp (تم تعديل الرابط ليعمل فوراً بشكل رسمي) */}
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

      {/* Right section: تشغيل ملف الـ JSON المتحرك باحترافية */}
      <div className="flex-1 w-full order-1 md:order-2 flex justify-center items-center min-h-[300px] md:min-h-[400px]">
        <div className="w-full max-w-[350px] md:max-w-[450px] aspect-square">
          <DotLottiePlayer
            src={DevAnimationData} // ملف الـ JSON المستورد فوق
            autoplay
            loop
            style={{ width: "100%", height: "100%" }}
          />
        </div>
      </div>

    </section>
  );
};

export default Hero;
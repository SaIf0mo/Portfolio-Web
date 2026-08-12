import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="w-full border-t border-sub shadow-border pt-10 -mb-9 mt-12">
      <div className="container mx-auto px-6 flex flex-col-reverse md:flex-row justify-between items-center gap-6">
        <div className="text-sub text-sm font-medium">
          © {new Date().getFullYear()}{" "}
          <span className="text-txt">Saif Mohamed</span>. All rights reserved.
        </div>

        <div className="flex gap-6 text-lg">
          <a
            href="https://x.com/SaifAlDev"
            className="text-sub hover:text-blue transition-colors"
          >
            <FaXTwitter />
          </a>
          <a
            href="https://github.com/SaIf0mo"
            className="text-sub hover:text-blue transition-colors"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/saif-mohamed-235759333/"
            className="text-sub hover:text-blue transition-colors"
          >
            <FaLinkedin />
          </a>
        </div>

        <div className="text-sub text-sm">
          Built with <span className="text-blue">React</span> &{" "}
          <span className="text-blue">Tailwind</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

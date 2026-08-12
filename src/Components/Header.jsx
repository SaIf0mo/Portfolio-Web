import { SunMoon, TextAlignJustify, SunMedium } from "lucide-react";
import { useState, useEffect } from "react";

const links = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

const NavMenu = ({ menu }) => {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = "unset");
  }, []);
  return (
    <div className="fixed inset-0 h-screen w-screen bg-bgHeader/90">
      <div
        className="relative z-20 mt-10 w-96 container mx-auto border border-border
       rounded-2xl shadow shadow-bg px-4 py-8 bg-bg2 flex flex-col items-center gap-10 "
      >
        {links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            style={{ borderBottom: "1px solid var(--border)/95" }}
            className=" text-txt text-md font-medium pb-2 w-full ml-2 hover:text-blue transition-colors"
          >
            {link.name}
          </a>
        ))}
        <div
          onClick={() => {
            menu(false);
          }}
          className="absolute right-3 cursor-pointer font-semibold text-2xl 
          text-txt hover:rotate-180 transition-all hover:text-red-700 hover:font-bold"
        >
          X
        </div>
      </div>
    </div>
  );
};

export default function Header() {
  const [theme, setTheme] = useState("light");
  const [menu, setMenu] = useState(false);

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    setTheme(theme === "light" ? "dark" : "light");
  };
  return (
    <section className="flex items-center justify-between">
      <div className="hidden sm:block" />
      <TextAlignJustify
        className="sm:hidden text-txt"
        onClick={() => {
          setMenu(true);
          console.log(menu);
        }}
      />

      {menu && <NavMenu menu={setMenu} />}

      <ul className="hidden sm:flex items-center gap-10 px-6 py-2 rounded-2xl bg-bgHeader border border-border ">
        {links.map((link, id) => (
          <li
            key={id}
            className="text-txt text-sm font-medium hover:text-blue hover:scale-105 transition-all"
          >
            <a href={link.href}>{link.name}</a>
          </li>
        ))}
      </ul>

      <div
        onClick={toggleTheme}
        className="text-txt border rounded-full p-2 bg-bgHeader cursor-pointer"
      >
        {theme === "light" ? (
          <SunMedium className="w-6 h-6  hover:text-blue transition-colors" />
        ) : (
          <SunMoon className="w-6 h-6 hover:text-blue transition-colors" />
        )}
      </div>
    </section>
  );
}

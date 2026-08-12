import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

export default function ScrollToTop() {
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    window.addEventListener("scroll", () => {
      setShowBtn(window.scrollY > 0);
    });

    return () =>
      window.removeEventListener("scroll", () => {
        setShowBtn(window.scrollY > 0);
      });
  }, []);

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {showBtn && (
        <div
          onClick={scrollTop}
          className="fixed bottom-5 right-5 z-50 p-3 rounded-full bg-blue/40 hover:bg-blue
           text-white animate-bounce cursor-pointer shadow-lg hover:scale-105  duration-300"
        >
          <FaArrowUp />
        </div>
      )}
    </>
  );
}

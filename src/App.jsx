import Hero from "./Components/Hero";
// import Hero from "./Components/Heroo";
import Header from "./Components/Header";
import Marquee from "./Components/Marquee";
// import ProjectsSection from "./Components/Projects/ProjectsSection";
import ProjectSection from "./Components/Projects/ProjectSection";
import ScrollToTop from "./Components/ScrollTop";
import { Contact } from "lucide-react";
import ContactUs from "./Components/ContactUs";
import Footer from "./Components/Footer";

export default function App() {
  return (
    <div className="bg-bg min-h-screen relative overflow-hidden">
      <div className=" bg-bg2 min-h-screen container mx-auto p-14">
        {/* Home Page */}
        <header>
          <Header />
          <div className="w-full h-[1px] mt-4 bg-sub  shadow shadow-border"></div>
        </header>
        <main>
          <Hero />
          <div className="w-full h-[1px] mt-4 bg-sub  shadow shadow-border"></div>
          <ScrollToTop />
          <section>
            <Marquee />
          </section>
        </main>
        {/* Projects Page */}
        <section>
          <ProjectSection />
          <div className="w-full h-[1px] mt-4 bg-sub  shadow shadow-border"></div>
        </section>
        {/* Contact us */}
        <section>
          <ContactUs />
        </section>
        {/* Footer */}
        <footer>
          <Footer />
        </footer>
      </div>
    </div>
  );
}

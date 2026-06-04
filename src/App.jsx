import Hero from "./Components/Hero";
// import Hero from "./Components/Heroo";
import Header from "./Components/Header";
import Marquee from "./Components/Marquee";

export default function App() {
  return (
    <div className="bg-bg min-h-screen relative">
      <div className=" bg-bg2 min-h-screen container mx-auto p-14">
        <header>
          <Header />
          <div className="w-full h-[1px] mt-4 bg-sub  shadow shadow-border"></div>
        </header>
        <main>
          <Hero />
          <section className="">
            <Marquee />
          </section>
        </main>
      </div>
    </div>
  );
}

import { useEffect, useRef } from "react";
import { Toaster } from "sonner";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Nav from "./components/Nav";
import { SideSocials, SideEmail } from "./components/SideRails";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function HomePage() {
  return (
    <div className="bg-navy min-h-screen text-slate antialiased selection:bg-lightest-navy selection:text-lightest-slate">
      <Nav />
      <SideSocials />
      <SideEmail />

      <main id="content" className="mx-auto max-w-[1600px] px-6 sm:px-12 md:px-16 lg:px-24 xl:px-[100px]">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </main>

      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#112240",
            color: "#ccd6f6",
            border: "1px solid #233554",
            borderRadius: "4px",
            fontFamily: "Inter, sans-serif",
            fontSize: "0.9rem",
          },
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
      </Routes>
    </BrowserRouter>
  );
}

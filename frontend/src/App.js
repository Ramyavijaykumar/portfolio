import { useEffect } from "react";
import axios from "axios";
import { Toaster } from "sonner";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import CaseStudy from "./components/CaseStudy";
import DesignSystems from "./components/DesignSystems";
import Leadership from "./components/Leadership";
import AIAutomation from "./components/AIAutomation";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { portfolioData } from "./data/portfolio";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

function HomePage() {
  useEffect(() => {
    // Lightweight ping so the backend wakes up; ignore errors silently.
    axios.get(`${API}/`).catch(() => {});
  }, []);

  return (
    <div className="bg-bone min-h-screen text-ink">
      <Nav resumeFile={portfolioData.identity.resumeFile} />
      <main>
        <Hero />
        <About />
        <section id="work" data-testid="work-section">
          <div className="max-w-[1400px] mx-auto px-6 md:px-12 pt-24 md:pt-32 border-t border-[#D9D4C7]/60">
            <div className="flex items-end justify-between mb-2">
              <span className="overline">Section · 02</span>
              <span className="overline hidden md:inline">3 Case Studies</span>
            </div>
            <h2 className="headline text-4xl md:text-6xl lg:text-7xl max-w-4xl">
              Selected <em className="italic text-olive">work.</em>
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-[#3a3a3a]">
              Three projects that illustrate how I approach enterprise UI —
              from analytics dashboards to real-time messaging and information-dense
              trading workstations.
            </p>
          </div>
          {portfolioData.caseStudies.map((cs, idx) => (
            <CaseStudy key={cs.id} data={cs} index={idx} />
          ))}
        </section>
        <DesignSystems />
        <Leadership />
        <AIAutomation />
        <Contact />
      </main>
      <Footer />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#1A1A1A",
            color: "#F7F5F0",
            border: "1px solid #333",
            borderRadius: 0,
            fontFamily: "Outfit, sans-serif",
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

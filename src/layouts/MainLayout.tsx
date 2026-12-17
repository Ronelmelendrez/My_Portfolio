import React, { useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import { useTheme } from "../context/ThemeContext";
import GridCursorGlow from "../components/common/GridCursorGlow";

const MainLayout: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { pathname, hash } = useLocation();
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const sectionIds = [
      "about",
      "skills",
      "certificates",
      "projects",
      "services",
      "library",
      "contact",
    ];
    let frame = 0;

    const updateActiveSection = () => {
      const marker = window.scrollY + 160;
      let current = "";

      for (const id of sectionIds) {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= marker) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateActiveSection);
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-atmos" aria-hidden="true">
        <GridCursorGlow />
        <span className="atmos-orb atmos-orb-a" />
        <span className="atmos-orb atmos-orb-b" />
        <span className="atmos-orb atmos-orb-c" />
      </div>
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="flex-grow pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;

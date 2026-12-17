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
    const visibleSections = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.add(entry.target.id);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        let current = "";
        for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
          if (visibleSections.has(sectionIds[i])) {
            current = sectionIds[i];
            break;
          }
        }
        setActiveSection(current ?? "");
      },
      {
        rootMargin: "-160px 0px -55% 0px",
        threshold: 0,
      },
    );

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    const hashSection = hash.slice(1);
    if (sectionIds.includes(hashSection)) {
      setActiveSection(hashSection);
    }

    return () => observer.disconnect();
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

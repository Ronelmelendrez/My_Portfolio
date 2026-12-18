import React from "react";
import { motion } from "framer-motion";
import usePageMeta from "../hooks/usePageMeta";
import AboutHero from "../components/sections/AboutHero";
import AboutStory from "../components/sections/AboutStory";
import Currently from "../components/sections/Currently";
import AboutProjects from "../components/sections/AboutProjects";
import HowIWork from "../components/sections/HowIWork";
import AboutSkills from "../components/sections/AboutSkills";
import BeyondCode from "../components/sections/BeyondCode";
import PortfolioAbout from "../components/sections/PortfolioAbout";
import AboutFAQ from "../components/sections/AboutFAQ";
import AboutContact from "../components/sections/AboutContact";

const AboutPage: React.FC = () => {
  usePageMeta(
    "About Me",
    "Learn about my journey as an Information Technology student, software developer, and startup builder. Explore my projects, technical interests, and experience.",
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <AboutHero />
      <AboutStory />
      <Currently />
      <AboutProjects />
      <HowIWork />
      <AboutSkills />
      <BeyondCode />
      <PortfolioAbout />
      <AboutFAQ />
      <AboutContact />
    </motion.div>
  );
};

export default AboutPage;

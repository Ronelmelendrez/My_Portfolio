import { Suspense, lazy, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import ScrollToTop from "./components/layout/ScrollToTop";
import ScrollProgress from "./components/common/ScrollProgress";
import BackToTop from "./components/common/BackToTop";
import StickyMobileCta from "./components/common/StickyMobileCta";
import RouteLoader from "./components/common/RouteLoader";
import Home from "./pages/Home";

const Projects = lazy(() => import("./pages/Projects"));
const About = lazy(() => import("./pages/About"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const Contact = lazy(() => import("./pages/Contact"));
const ThankYou = lazy(() => import("./pages/ThankYou"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const NotFound = lazy(() => import("./pages/NotFound"));

function App() {
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      document.getElementById("lcp-shell")?.remove();
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <>
      <ScrollProgress />
      <ScrollToTop />
      <Suspense fallback={<RouteLoader />}>
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/thank-you" element={<ThankYou />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
      <BackToTop />
      <StickyMobileCta />
    </>
  );
}

export default App;

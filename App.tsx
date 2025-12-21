import { Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Footer from "./src/components/layout/Footer";
import Header from "./src/components/layout/Header";
import ScrollToTop from "./src/components/layout/ScrollToTop";
import AboutPage from "./src/pages/About";
import ContactPage from "./src/pages/Contact";
import Home from "./src/pages/Home";
import NotFound from "./src/pages/NotFound";
import ProjectDetailsPage from "./src/pages/ProjectDetails";
import ProjectsPage from "./src/pages/Projects";
import ServicesPage from "./src/pages/Services";

const App: React.FC = () => {
  return (
    <Theme
      appearance="inherit"
      radius="large"
      scaling="100%"
      className="min-h-screen w-full bg-gray-50 font-manrope text-text-secondary"
    >
      <Router>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailsPage />} />
            <Route path="/about-us" element={<AboutPage />} />
            <Route path="/contact-us" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />

        <ScrollToTop />
        <ToastContainer
          position="top-right"
          autoClose={3000}
          newestOnTop
          closeOnClick
          pauseOnHover
        />
      </Router>
    </Theme>
  );
};

export default App;

import { Theme } from "@radix-ui/themes";
import "@radix-ui/themes/styles.css";
import React from "react";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Footer from "./src/components/layout/Footer";
import Header from "./src/components/layout/Header";
import Home from "./src/pages/Home";
import NotFound from "./src/pages/NotFound";

const App: React.FC = () => {
  return (
    <Theme
      appearance="inherit"
      radius="large"
      scaling="100%"
      className="font-manrope min-h-screen w-full bg-gray-50 text-text-secondary"
    >
      <Router>
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />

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

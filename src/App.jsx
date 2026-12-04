
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetails from "./pages/ServiceDetails";
import Packages from "./pages/Packages";
import Contact from "./pages/Contact";
import "./App.css";

function App() 
  {
  const [darkMode, setDarkMode] = useState(false);

  function toggleTheme() {
    setDarkMode(!darkMode);
  }

  return (
    <BrowserRouter>
      <div className={darkMode ? "app dark-mode" : "app"}>
        <Navbar
          darkMode={darkMode}
          toggleTheme={toggleTheme}
        />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:serviceName" element={<ServiceDetails />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;

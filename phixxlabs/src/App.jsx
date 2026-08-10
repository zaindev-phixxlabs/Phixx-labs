import { Routes, Route } from "react-router-dom";
import Cursor from "./components/Cursor";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import MainPage from "./pages/MainPage";
import PosLandingPage from "./pages/PosLandingPage";
import AboutPage from "./pages/AboutPage";
import './App.css';

function App() {

  
  return (
    <> 
    <Cursor />
      <Navbar />

      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/Features" element={<PosLandingPage />} />
        <Route path="/About" element={<AboutPage />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;
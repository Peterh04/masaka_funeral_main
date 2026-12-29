import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Layout from "./components/Layout.jsx";
import Services from "./pages/Services.jsx";
import CostCalculator from "./pages/CostCalculator.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route element={<Services />} path="/services" />
        <Route element={<CostCalculator />} path="/cost-calculator" />
        <Route element={<About />} path="/about" />
        <Route element={<Contact />} path="/contact" />
      </Route>
    </Routes>
  );
}

export default App;

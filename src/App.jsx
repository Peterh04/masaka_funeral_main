import "./App.css";
import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Layout from "./components/Layout.jsx";
import Services from "./pages/Services.jsx";
import CostCalculator from "./pages/CostCalculator.jsx";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route element={<Services />} path="/services" />
        <Route element={<CostCalculator />} path="/cost-calculator" />
      </Route>
    </Routes>
  );
}

export default App;

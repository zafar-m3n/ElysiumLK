import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Brands from "./pages/Brands";
import Dnex from "./pages/Dnex";
import Apex from "./pages/Apex";
import Services from "./pages/Services";
import Cosrx from "./pages/Cosrx";
import Divisions from "./pages/Divisions";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="brands" element={<Brands />} />
        <Route path="products/d-nex-vitamin-d3-k2" element={<Dnex />} />
        <Route path="products/apex" element={<Apex />} />
        <Route path="services" element={<Services />} />
        <Route path="cosrx-success-story" element={<Cosrx />} />
        <Route path="divisions" element={<Divisions />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

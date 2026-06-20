import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./styles.css";

import Header from "./Header";
import Footer from "./Footer";
import Home from "./Home";
import Login from "./Login";
import Signup from "./Signup";
import Dashboard from "./Dashboard";
import FlightSearch from "./FlightSearch";
import Verification from "./Verification";
import Confirmation from "./Confirmation";

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/flights" element={<FlightSearch />} />
        <Route path="/verification" element={<Verification />} />
        <Route path="/confirmation" element={<Confirmation />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

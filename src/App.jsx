import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavBar from "./components/navbar";
import { Home } from "./pages/home";
import { Experience } from "./pages/experience";
import { Contact } from "./pages/contact";
import Episodio from "./pages/Episodio";
import "./css/App.css";

export default function App() {
return (
<Router>
<NavBar />
<Routes>
<Route path="/" element={<Home />} />
<Route path="/experiencia" element={<Experience />} />
<Route path="/contacto" element={<Contact />} />
<Route path="/episodio" element={<Episodio />} />
</Routes>
</Router>
);
}
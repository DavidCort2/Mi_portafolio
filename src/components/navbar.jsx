import { Link } from "react-router-dom";
import "../css/App.css";

export default function NavBar() {
return (
<nav className="navbar">
<h2 className="logo">Mi Hoja de vida</h2>
<div className="nav-links">
<Link to="/">Presentación</Link>
<Link to="/experiencia">Experiencia</Link>
<Link to="/contacto">Contacto</Link>
<Link to="/episodio">Episodio</Link>
</div>
</nav>
);
}
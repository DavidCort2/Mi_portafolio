import "../css/home.css";
import foto from "../img/perfil.jpg";

export function Home() {
return (
<div className="page home">
<div className="card intro-card">
<h1 className="title">Presentación</h1>
<img src={foto} alt="Foto de perfil" className="profile-img"/>
<p>
Hola, soy <strong>David Cortes</strong>, desarrollador Jr actualmente aprendiendo nuevas tecologias y mejorando mis habilidades en el desarrollo web. Me apasiona crear soluciones eficientes y atractivas que mejoren la experiencia del usuario.
</p>
<h1 className="title">Habilidades</h1>
<ul>
    <li>
Trabajo en equipo 
    </li>
    <li>
desarrollo en html, css y javascript(react)
    </li>
    <li>
Control de versiones: Git, GitHub
    </li>
    <li>
comuunicacion efectiva
    </li>
</ul>
</div>
</div>
);
}
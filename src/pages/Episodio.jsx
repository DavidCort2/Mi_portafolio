import React, { useEffect, useState } from "react";
import "../css/rick&morty.css";

export default function Episodio() {
    const [Episodes, setEpisodes] = useState([]);

    useEffect(() => {
        fetch("https://rickandmortyapi.com/api/episode/28")
            .then((response) => response.json())
            .then((data) => {
                setEpisodes([data]);
            })
            .catch((error) => {
                console.error("Error al cargar el episodio", error);
            });
    }, []);

return (
    <div className="episodio-container">
        <h1 className="episodio-title">Episodios de Rick and Morty</h1>

        <ul className="episodio-list">
            {Episodes.map((episode28) => (
                <li key={episode28.id} className="episodio-card">
                    <h2 className="episodio-name">{episode28.name}</h2>

                    <p><strong>Fecha de emisión:</strong> {episode28.air_date}</p>
                    <p><strong>Código:</strong> {episode28.episode}</p>
                    <p><strong>ID del episodio:</strong> {episode28.id}</p>
                    <p><strong>URL del episodio:</strong> {episode28.url}</p>
                </li>
            ))}
        </ul>
    </div>
);
}
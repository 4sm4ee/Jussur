// YouthStats.js
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom"; // Import Link for navigation
import "./Youthstats.css"; // Import the CSS file

const YouthStats = () => {
  const [stats, setStats] = useState({
    identifiedProjectHolders: 0,
    accompaniedProjectHolders: 0,
    identifiedYouth: 0,
    favs: 0,
    education: 0,
    codeBarmajati: 0,
    incubation: 0,
    accompanied: 0,
    francais: 0,
    anglais: 0,
    allemand: 0,
  });
  const [loading, setLoading] = useState(true); // Add loading state

  useEffect(() => {
    fetch("http://localhost:5000/api/youth-stats")
      .then((res) => res.json())
      .then((data) => {
        setStats(data);
        setLoading(false); // Set loading to false once data is fetched
      })
      .catch((err) => {
        console.log("Error fetching youth stats:", err);
        setLoading(false); // Stop loading even if there's an error
      });
  }, []);

  return (
    <div className="youth-stats-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">JUSSUR</div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/users">Les Inscrits</Link>
          <Link to="/add-user">Ajouter Inscription</Link>
          <Link to="/stats">Statistiques H/F</Link>
          <Link to="/youth-stats" className="active">
            Statistiques Jeunes
          </Link>
          <Link to="/about">About us</Link>
        </div>
      </nav>

      {/* Stats Section */}
      <div className="stats-container">
        <h2>Récapitulatif Global des Réalisations</h2>
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <ul className="stats-list">
            <li>Projet Identifié : {stats.identifiedProjectHolders}</li>
            <li>Projet Accompagné : {stats.accompaniedProjectHolders}</li>
            <li>Jeunes Identifiés : {stats.identifiedYouth}</li>
            <li>FAVS : {stats.favs}</li>
            <li>Éducation Préscolaire : {stats.education}</li>
            <li>Code-Barmajati : {stats.codeBarmajati}</li>
            <li>Incubation : {stats.incubation}</li>
            <li>Accompagnés : {stats.accompanied}</li>
            <li>Français : {stats.francais}</li>
            <li>Anglais : {stats.anglais}</li>
            <li>Allemand : {stats.allemand}</li>
          </ul>
        )}
      </div>
    </div>
  );
};

export default YouthStats;
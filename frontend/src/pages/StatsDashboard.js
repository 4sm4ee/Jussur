// StatsDashboard.js
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Doughnut } from "react-chartjs-2"; // Import both Doughnut and Bar
import "chart.js/auto";
import "./StatsDashboard.css";

const StatsDashboard = () => {
  // State for each type of statistic
  const [genderStats, setGenderStats] = useState({ male: 0, female: 0 });
  const [youthStats, setYouthStats] = useState({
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
  const [youngAccompaniedStats, setYoungAccompaniedStats] = useState({
    between18And30: 0,
    between30And45: 0,
    over45: 0,
  });
  const [projectStats, setProjectStats] = useState({
    accompagné: 0,
    identifié: 0,
  });
  const [loading, setLoading] = useState(true);

  // Fetch all stats on mount
  useEffect(() => {
    Promise.all([
      fetch("http://localhost:5000/api/gender-stats").then((res) => res.json()),
      fetch("http://localhost:5000/api/youth-stats").then((res) => res.json()),
      fetch("http://localhost:5000/api/young-accompanied").then((res) => res.json()),
      fetch("http://localhost:5000/api/project-stats").then((res) => res.json()),
    ])
      .then(([genderData, youthData, youngAccompaniedData, projectData]) => {
        setGenderStats(genderData);
        setYouthStats(youthData);
        setYoungAccompaniedStats(youngAccompaniedData);
        setProjectStats(projectData);
        setLoading(false);
      })
      .catch((err) => {
        console.log("Error fetching stats:", err);
        setLoading(false);
      });
  }, []);

  // Data and options for Gender Stats (Progress Ring)
  const genderData = {
    labels: ["Men", "Women"],
    datasets: [
      {
        data: [genderStats.male, genderStats.female],
        backgroundColor: ["#36A2EB", "#FF6384"],
        borderWidth: 2,
        borderColor: "#fff",
      },
    ],
  };

  // Data and options for Young Accompanied Stats (Progress Ring instead of Bar)
  const youngAccompaniedData = {
    labels: ["18-30 ans", "30-45 ans", "+45 ans"],
    datasets: [
      {
        data: [
          youngAccompaniedStats.between18And30,
          youngAccompaniedStats.between30And45,
          youngAccompaniedStats.over45,
        ],
        backgroundColor: ["#36A2EB", "#4CAF50", "#FF6384"],
        borderWidth: 2,
        borderColor: "#fff",
      },
    ],
  };

  // Data and options for Project Stats (Progress Ring instead of Pie)
  const projectData = {
    labels: ["Accompagnés", "Identifiés"],
    datasets: [
      {
        data: [projectStats.accompagné, projectStats.identifié],
        backgroundColor: ["#FF6384", "#36A2EB"],
        borderWidth: 2,
        borderColor: "#fff",
      },
    ],
  };

  const chartOptions = {
    cutout: "70%", // Creates the hole in the center for a progress ring
    plugins: {
      legend: {
        position: "top",
        labels: {
          font: {
            family: "Poppins",
            size: 14,
          },
          color: "#002b5c",
        },
      },
      tooltip: {
        enabled: true,
      },
    },
  };

  return (
    <div className="stats-dashboard-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">JUSSUR</div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/users">Les Inscrits</Link>
          <Link to="/add-user">Ajouter Inscription</Link>
          <Link to="/stats" className="active">
            Statistiques
          </Link>
          <Link to="/about">About us</Link>
        </div>
      </nav>

      {/* Stats Sections */}
      <div className="stats-sections">
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <>
            {/* Gender Stats Section */}
            <div className="stats-section">
              <h2>Gender Statistics</h2>
              <div className="progress-ring-wrapper">
                <Doughnut data={genderData} options={chartOptions} />
              </div>
            </div>

            {/* Youth Stats Section */}
            <div className="stats-section">
              <h2>Récapitulatif Global des Réalisations</h2>
              <ul className="stats-list">
                <li>Projet Identifié : {youthStats.identifiedProjectHolders}</li>
                <li>Projet Accompagné : {youthStats.accompaniedProjectHolders}</li>
                <li>Jeunes Identifiés : {youthStats.identifiedYouth}</li>
                <li>FAVS : {youthStats.favs}</li>
                <li>Éducation Préscolaire : {youthStats.education}</li>
                <li>Code-Barmajati : {youthStats.codeBarmajati}</li>
                <li>Incubation : {youthStats.incubation}</li>
                <li>Accompagnés : {youthStats.accompanied}</li>
                <li>Français : {youthStats.francais}</li>
                <li>Anglais : {youthStats.anglais}</li>
                <li>Allemand : {youthStats.allemand}</li>
              </ul>
            </div>

            {/* Young Accompanied Stats Section */}
            <div className="stats-section">
              <h2>Porteurs de projet accompagnés</h2>
              <div className="progress-ring-wrapper">
                <Doughnut data={youngAccompaniedData} options={chartOptions} />
              </div>
            </div>

            {/* Project Stats Section */}
            <div className="stats-section">
              <h2>Statistiques des porteurs de projet</h2>
              <div className="progress-ring-wrapper">
                <Doughnut data={projectData} options={chartOptions} />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default StatsDashboard;
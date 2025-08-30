// GenderStats.js
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Doughnut } from "react-chartjs-2"; // Use Doughnut CHART
import "chart.js/auto";
import "./genderstats.css";

const GenderStats = () => {
  const [stats, setStats] = useState({ male: 0, female: 0 });

  useEffect(() => {
    fetch("http://localhost:5000/api/gender-stats")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.log("Error fetching gender stats:", err));
  }, []);

  const data = {
    labels: ["Men", "Women"],
    datasets: [
      {
        data: [stats.male, stats.female],
        backgroundColor: ["#36A2EB", "#FF6384"],
        borderWidth: 2,
        borderColor: "#fff", // White border between segments
      },
    ],
  };

  const options = {
    cutout: "70%", // the hole  (progress ring)
    plugins: {
      legend: {
        position: "top",
        labels: {
          font: {
            family: "Poppins", // Poppins font
            size: 14,
          },
          color: "#002b5c", // Match the heading color
        },
      },
      tooltip: {
        enabled: true,
      },
    },
  };

  return (
    <div className="gender-stats-container">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">JUSSUR</div>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/users">Les Inscrits</Link>
          <Link to="/add-user">Ajouter Inscription</Link>
          <Link to="/stats" className="active">
            Statistiques H/F
          </Link>
          <Link to="/youth-stats">Statistiques Jeunes</Link>
          <Link to="/about">About us</Link>
        </div>
      </nav>

      {/* Chart Section */}
      <div className="chart-container">
        <h2>Gender Statistics</h2>
        {stats.male === 0 && stats.female === 0 ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="progress-ring-wrapper">
            <Doughnut data={data} options={options} />
          </div>
        )}
      </div>
    </div>
  );
};

export default GenderStats;
import React, { useEffect, useState } from "react";
import { Pie } from "react-chartjs-2";
import "chart.js/auto";

const ProjectStates = () => {
  const [stats, setStats] = useState({ accompagné: 0, identifié: 0 });

  useEffect(() => {
    fetch("http://localhost:5000/api/project-stats")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.log("Error fetching project stats:", err));
  }, []);

  const data = {
    labels: ["Accompagnés", "Identifiés"],
    datasets: [
      {
        data: [stats.accompagné, stats.identifié],
        backgroundColor: ["#FF6384", "#36A2EB"],
      },
    ],
  };

  return (
    <div>
      <h2>Statistiques des porteurs de projet</h2>
      <Pie data={data} />
    </div>
  );
};

export default ProjectStates;
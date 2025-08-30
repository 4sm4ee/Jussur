import React, { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";

const YoungAccompanied = () => {
  const [stats, setStats] = useState({ between18And30: 0, between30And45: 0, over45: 0 });

  useEffect(() => {
    fetch("http://localhost:5000/api/young-accompanied")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.log("Error fetching young accompanied stats:", err));
  }, []);

  const data = {
    labels: ["18-30 ans", "30-45 ans", "+45 ans"],
    datasets: [
      {
        label: "Nombre de porteurs accompagnés",
        data: [stats.between18And30, stats.between30And45, stats.over45],
        backgroundColor: ["#36A2EB", "#4CAF50", "#FF6384"],
      },
    ],
  };

  return (
    <div>
      <h2>Porteurs de projet accompagnés</h2>
      <Bar data={data} />
    </div>
  );
};

export default YoungAccompanied;

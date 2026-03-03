import React, { useEffect, useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);
function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get(`${process.env.REACT_APP_API_URL}/api/history`)
      .then(res => setData(res.data));
  }, []);

  const chartData = {
    labels: data.map(d => d._time),
    datasets: [
      {
        label: "Weight",
        data: data.filter(d => d._field === "weight_kg").map(d => d._value),
      }
    ]
  };

  return (
    <div>
      <h1>IoT Measurement Dashboard</h1>
      <Line data={chartData} />
    </div>
  );
}

export default App;
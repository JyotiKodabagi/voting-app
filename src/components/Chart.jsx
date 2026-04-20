import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

// register chart components
ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function Chart({ data }) {
  const chartData = {
    labels: ["Jyoti", "Raghav", "Vivek"],
    datasets: [
      {
        label: "Votes",
        data: [
          data.Jyoti || 0,
          data.Raghav || 0,
          data.Vivek || 0
        ]
      }
    ]
  };

  return (
    <div style={{ width: "400px", margin: "auto" }}>
      <Bar data={chartData} />
    </div>
  );
}

export default Chart;
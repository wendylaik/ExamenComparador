import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend);

export default function LanguageChart({ languages }) {
  const labels = Object.keys(languages);
  const values = Object.values(languages);

  const data = {
    labels,
    datasets: [
      {
        data: values,
        backgroundColor: [
          "#0d6efd", "#198754", "#ffc107", "#dc3545", "#6f42c1", "#20c997",
        ],
      },
    ],
  };

  const options = {
    maintainAspectRatio: false,
    plugins: {
      legend: { position: "bottom" },
    },
  };

  return (
    <div
      className="my-3"
      style={{
        width: "250px",
        height: "250px", 
        margin: "0 auto",
      }}
    >
      <h5 className="text-center">Lenguajes usados</h5>
      <Doughnut data={data} options={options} />
    </div>
  );
}

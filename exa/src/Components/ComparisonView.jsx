import { useState } from "react";
import axios from "axios";
import { Button, Form, Spinner, Alert } from "react-bootstrap";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export default function ComparisonView() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [userData, setUserData] = useState({});
  const [error, setError] = useState("");

  const handleCompare = async () => {
    const users = input
      .split(",")
      .map((u) => u.trim())
      .filter((u) => u);

    if (users.length < 2) {
      setError("Por favor, ingresa al menos dos usuarios separados por comas.");
      return;
    }

    setError("");
    setUserData({});
    setLoading(true);

    try {
      const results = {};

      // Itera sobre los usuarios ingresados
      for (const username of users) {
        const reposRes = await axios.get(`https://api.github.com/users/${username}/repos`);
        const repos = reposRes.data;

        const langTotals = {};

        //esto recorre cada repositorio y suma los lenguajes
        for (const repo of repos) {
          try {
            const langRes = await axios.get(
              `https://api.github.com/repos/${username}/${repo.name}/languages`
            );
            const langs = langRes.data;

            for (const [lang, value] of Object.entries(langs)) {
              langTotals[lang] = (langTotals[lang] || 0) + value;
            }
          } catch {
            // Algunos repos pueden no devolver lenguajes
          }
        }

        results[username] = langTotals;
      }

      setUserData(results);
    } catch (err) {
      console.error(err);
      setError("Error al obtener datos. Verifica los nombres o el límite de la API.");
    } finally {
      setLoading(false);
    }
  };

  //Aquí se preparan los datos para el gráfico
  const chartData = (() => {
    const allLangs = new Set();
    Object.values(userData).forEach((langs) =>
      Object.keys(langs).forEach((lang) => allLangs.add(lang))
    );

    const labels = Array.from(allLangs);

    const datasets = Object.entries(userData).map(([username, langs], i) => {
      const values = labels.map((lang) => langs[lang] || 0);

      return {
        label: username,
        data: values,
        backgroundColor: `hsl(${(i * 80) % 360}, 70%, 60%)`, 
      };
    });

    return { labels, datasets };
  })();

  return (
    <div className="container">
      <h2 className="text-center mb-3">Comparator</h2>
      <p className="text-center text-muted mb-4">
        Ingresa varios nombres de usuario separados por comas.
      </p>

      <div className="d-flex justify-content-center mb-4">
        <Form.Control
          type="text"
          placeholder="Ejemplo: torvalds, gaearon, KeissV"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ maxWidth: "500px" }}
        />
        <Button
          variant="primary"
          onClick={handleCompare}
          disabled={loading}
          className="ms-2"
        >
          {loading ? <Spinner animation="border" size="sm" /> : "Comparar"}
        </Button>
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      {loading && (
        <div className="text-center my-4">
          <Spinner animation="border" />
          <p className="mt-2">Analizando usuarios...</p>
        </div>
      )}

      {/*Muestra el gráfico*/}
      {!loading && Object.keys(userData).length > 0 && (
        <div style={{ height: "450px" }}>
          <Bar
            data={chartData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              indexAxis: "y",
              plugins: {
                legend: { position: "bottom" },
                title: { display: true, text: "Comparación de lenguajes por usuario" },
              },
              scales: {
                x: {
                title: { display: true, text: "Bytes de código" }, 
                ticks: { font: { size: 11 } },
                },
                y: {
                title: { display: true, text: "Lenguajes" }, 
                ticks: {
                    autoSkip: false,
                    font: { size: 11 },
                },
                },
            },
            }}
          />
        </div>
      )}
    </div>
  );
}

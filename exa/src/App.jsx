import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import SingleUserView from "./Components/SingleUserView";
import ComparisonView from "./Components/ComparisonView";

export default function App() {
  const [mode, setMode] = useState("single");

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-light bg-light sticky-top shadow-sm">
        <div className="container">
          <span className="navbar-brand fw-bold">Analizator</span>
          <div className="ms-auto">
            <button
              className={`btn btn-${mode === "single" ? "primary" : "outline-primary"} mx-1`}
              onClick={() => setMode("single")}
            >
              Individual
            </button>
            <button
              className={`btn btn-${mode === "compare" ? "primary" : "outline-primary"} mx-1`}
              onClick={() => setMode("compare")}
            >
              Comparar
            </button>
          </div>
        </div>
      </nav>

      <div className="container py-4">
        {mode === "single" ? <SingleUserView /> : <ComparisonView />}
      </div>
    </>
  );
}




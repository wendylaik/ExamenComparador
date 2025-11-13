import { useState } from "react";
import axios from "axios";
import RepoCard from "./RepoCard";
import RepoDetails from "./RepoDetails";
import { Container, Row, Col, Form, Button, Spinner, Alert } from "react-bootstrap";

export default function SingleUserView() {
  const [username, setUsername] = useState("");
  const [repos, setRepos] = useState([]);
  const [selectedRepo, setSelectedRepo] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRepos = async () => {
    if (!username.trim()) return;
    setLoading(true);
    setError("");
    setSelectedRepo(null);

    try {
      const res = await axios.get(`https://api.github.com/users/${username}/repos`);
      setRepos(res.data);
    } catch {
      setError("No se pudo obtener la información. Verifica el nombre de usuario.");
      setRepos([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="my-4">
      <h1 className="text-center mb-3">Analizator</h1>
      <p className="text-center text-muted mb-4">
        Analiza los repositorios y lenguajes de cualquier usuario público de GitHub.
      </p>

      <Row className="justify-content-center mb-4">
        <Col xs={10} md={6}>
          <Form.Control
            type="text"
            placeholder="Ejemplo: KeissV"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </Col>
        <Col xs="auto">
          <Button variant="primary" onClick={fetchRepos} disabled={loading}>
            {loading ? <Spinner animation="border" size="sm" /> : "Buscar"}
          </Button>
        </Col>
      </Row>

      {error && <Alert variant="danger">{error}</Alert>}

      <Row>
        {repos.map((repo) => (
          <Col key={repo.id} xs={12} md={6} lg={4} className="mb-3">
            <RepoCard repo={repo} onSelect={() => setSelectedRepo(repo)} />
          </Col>
        ))}
      </Row>

      {selectedRepo && (
        <RepoDetails
          repo={selectedRepo}
          username={username}
          onClose={() => setSelectedRepo(null)}
        />
      )}
    </Container>
  );
}

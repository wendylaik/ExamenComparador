import { Card } from "react-bootstrap";

export default function RepoCard({ repo, onSelect }) {
  return (
    <Card onClick={onSelect} style={{ cursor: "pointer" }}>
      <Card.Body>
        <Card.Title>{repo.name}</Card.Title>
        <Card.Text>{repo.description || "Sin descripción"}</Card.Text>
        <div className="d-flex justify-content-between text-muted small">
          <span>⭐ {repo.stargazers_count}</span>
          <span>⎇ {repo.forks_count}</span>
          <span>{repo.language || "?"}</span>
        </div>
      </Card.Body>
    </Card>
  );
}


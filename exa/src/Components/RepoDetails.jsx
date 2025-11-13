import { useEffect, useState } from "react";
import axios from "axios";
import { Modal, Spinner, ListGroup } from "react-bootstrap";
import LanguageChart from "./LanguageChart";

export default function RepoDetails({ repo, username, onClose }) {
  const [languages, setLanguages] = useState({});
  const [commits, setCommits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const langRes = await axios.get(
          `https://api.github.com/repos/${username}/${repo.name}/languages`
        );

        // Traer todos los commits (paginados)
        let allCommits = [];
        let page = 1;
        let hasMore = true;

        while (hasMore) {
          const res = await axios.get(
            `https://api.github.com/repos/${username}/${repo.name}/commits?per_page=100&page=${page}`
          );
          allCommits = [...allCommits, ...res.data];
          hasMore = res.data.length === 100;
          page++;
        }

        setLanguages(langRes.data);
        setCommits(allCommits);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [repo, username]);

  return (
    <Modal show onHide={onClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>{repo.name}</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {loading ? (
          <div className="text-center">
            <Spinner animation="border" />
          </div>
        ) : (
          <>
            <p>{repo.description || "Sin descripción"}</p>
            <LanguageChart languages={languages} />

            <h5>Commits del repositorio</h5>
            <div style={{ maxHeight: "300px", overflowY: "auto" }}>
              <ListGroup>
                {commits.map((c) => (
                  <ListGroup.Item key={c.sha}>
                    <strong>{c.commit.message}</strong>
                    <br />
                    <small>
                      {c.commit.author.name} —{" "}
                      {new Date(c.commit.author.date).toLocaleString()}
                    </small>
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </div>
          </>
        )}
      </Modal.Body>
    </Modal>
  );
}


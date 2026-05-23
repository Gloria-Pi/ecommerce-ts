import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

export default function ErrorPage() {
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Body>
        <Card.Title>404</Card.Title>
        <Card.Text>NOT FOUND</Card.Text>
        <Button as="a" variant="primary" href="/">
          Torna alla home
        </Button>
      </Card.Body>
    </Card>
  );
}

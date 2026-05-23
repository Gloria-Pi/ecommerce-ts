// Ogni card deve contenere:

// immagine prodotto
// titolo
// prezzo
// categoria
// bottone “Dettagli”
// bottone “Aggiungi al carrello”

import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

interface ECardProps {
  src: string;
  title: string;
  text: string;
  buttonText: string;
  handleClick: () => void;
}

export default function ECard({
  src,
  title,
  text,
  buttonText,
  handleClick,
}: ECardProps) {
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img variant="top" src={src} />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{text}</Card.Text>
        <Button variant="primary" onClick={handleClick}>
          {buttonText}
        </Button>
      </Card.Body>
    </Card>
  );
}

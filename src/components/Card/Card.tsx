import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";

interface ECardProps {
  src: string;
  title: string;
  description: string;
  price: string;
  category: string;
  buttonDetails: string;
  buttonCart: string;
  handleClickDetails: () => void;
  handleClickCart: () => void;
}

export default function ECard({
  src,
  title,
  description,
  category,
  price,
  buttonDetails,
  buttonCart,
  handleClickDetails,
  handleClickCart,
}: ECardProps) {
  return (
    <Card style={{ width: "18rem" }}>
      <Card.Img variant="top" src={src} />
      <Card.Body>
        <Card.Title>{title}</Card.Title>
        <Card.Text>{description}</Card.Text>
        <Card.Text>{category}</Card.Text>
        <Card.Text>{price}</Card.Text>
        <Button variant="info" onClick={handleClickDetails}>
          {buttonDetails}
        </Button>
        <Button variant="primary" onClick={handleClickCart}>
          {buttonCart}
        </Button>
      </Card.Body>
    </Card>
  );
}

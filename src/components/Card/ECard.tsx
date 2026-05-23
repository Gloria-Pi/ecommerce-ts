import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import "./ECard.css";
import { Badge } from "react-bootstrap";
interface ECardProps {
  src: string;
  title: string;
  description: string;
  price: number;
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
    <Card
      className="ECard"
      style={{ width: "22rem" }}
      bg="light"
      text="dark"
      border="dark"
    >
      <Card.Img className="ECard__img" variant="top" src={src} />
      <Card.Body className="ECard__content">
        <div className="ECard__badges">
          <Badge bg="dark">{category}</Badge>
          <Badge bg="dark">{price}</Badge>
        </div>
        <div className="ECard__text">
          <Card.Title>{title}</Card.Title>
          <Card.Text className="line-clamp">{description}</Card.Text>
        </div>
        <div className="ECard__buttons">
          <Button variant="outline-primary" onClick={handleClickDetails}>
            {buttonDetails}
          </Button>
          <Button variant="primary" onClick={handleClickCart}>
            {buttonCart}
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

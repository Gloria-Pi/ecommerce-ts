import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import "./ECard.css";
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
        <div className="ECard__text">
          <Card.Title>{title}</Card.Title>
          <Card.Text className="line-clamp">{description}</Card.Text>
          <Card.Text>{category}</Card.Text>
          <Card.Text>{price}</Card.Text>
        </div>
        <div className="ECard__buttons">
          <Button variant="info" onClick={handleClickDetails}>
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

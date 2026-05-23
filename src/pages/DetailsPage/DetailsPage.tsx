// import type { ProductType } from "../../utils/constants";
import { Link, useNavigate, useParams } from "react-router";
import useProductsContext from "../../hooks/useProductsContext";
import { useEffect } from "react";
import { Button } from "react-bootstrap";

export default function DetailsPage() {
  const params = useParams();
  const navigate = useNavigate();
  const { fetchProductDetails, productDetails } = useProductsContext();
  useEffect(() => {
    if (!params.productId) return;
    fetchProductDetails(params.productId);
  }, []);

  if (!productDetails) return;

  function handleClickCart() {
    //
  }
  return (
    <>
      <section>
        <h2>{productDetails.title}</h2>

        <div className="DetailsPage">
          <div className="image">
            <img src={productDetails.image} alt={productDetails.title} />
          </div>
        </div>

        <div className="details">
          <p>{productDetails.description}</p>
          <p>{productDetails.category}</p>
          <p>{productDetails.price}</p>
        </div>

        <div className="buttons">
          <Button variant="info" onClick={() => navigate("/#")}>
            Torna indietro
          </Button>
          <Button variant="primary" onClick={handleClickCart}>
            Aggiungi al carrello
          </Button>
        </div>
      </section>
    </>
  );
}

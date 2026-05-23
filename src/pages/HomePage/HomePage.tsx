import ECard from "../../components/Card/ECard";
import { useNavigate } from "react-router";
import useProductsContext from "../../hooks/useProductsContext";
import { Spinner } from "react-bootstrap";
import "./HomePage.css";

export default function Homepage() {
  const { products, isLoading, error } = useProductsContext();
  const navigate = useNavigate();

  return (
    <>
      <section className="HomePage">
        <h2>Homepage</h2>
        <div className="cards">
          {isLoading && (
            <Spinner animation="border" role="status">
              <span className="visually-hidden">Loading...</span>
            </Spinner>
          )}

          {error && <p>Error: {error}</p>}

          {!isLoading &&
            !error &&
            products.map((p) => (
              <ECard
                key={p.id}
                src={p.image}
                title={p.title}
                description={p.description}
                price={p.price}
                category={p.category}
                buttonDetails="Dettagli"
                buttonCart="Aggiungi"
                // handleClickDetails={() => navigate(`/${p.id}`)}
                handleClickDetails={() => navigate(`/${p.id}`)}
                handleClickCart={() => console.log("Click carrello")}
              />
            ))}
        </div>
      </section>
    </>
  );
}

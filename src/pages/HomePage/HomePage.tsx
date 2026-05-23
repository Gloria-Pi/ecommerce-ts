import { useNavigate } from "react-router";
import ECard from "../../components/Card/ECard";
import useProductsContext from "../../hooks/useProductsContext";
import "./HomePage.css";
// loading iniziale
// gestione errore fetch
// cards responsive

export default function Homepage() {
  const { products } = useProductsContext();
  const navigate = useNavigate();

  return (
    <>
      <section className="HomePage">
        <h2>Homepage</h2>
        <div className="cards">
          {products.map((p) => (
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

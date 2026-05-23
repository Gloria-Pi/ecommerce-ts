import { useNavigate } from "react-router";
import ECard from "../components/Card/ECard";
import useProductsContext from "../hooks/useProductsContext";

// loading iniziale
// gestione errore fetch
// cards responsive

export default function Homepage() {
  const { products } = useProductsContext();
  const navigate = useNavigate();

  function handleNavigation(id: number) {
    navigate(`/${id}`);
  }
  return (
    <>
      <section>
        <h2>Homepage</h2>
        <div className="card">
          {products.map((p) => (
            <ECard
              key={p.id}
              src={p.image}
              title={p.title}
              description={p.description}
              price={p.price}
              category={p.category}
              buttonDetails="Dettagli"
              buttonCart="Aggiungi al carrello"
              // handleClickDetails={() => navigate(`/${p.id}`)}
              handleClickDetails={() => handleNavigation(p.id)}
              handleClickCart={() => console.log("Click carrello")}
            />
          ))}
        </div>
      </section>
    </>
  );
}

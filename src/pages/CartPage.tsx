import ECard from "../components/Card/ECard";
import useProductsContext from "../hooks/useProductsContext";

export default function CartPage() {
  const { products } = useProductsContext();

  return (
    <>
      <section>
        <h2>Carrello</h2>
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
              handleClickDetails={() => console.log("Click dettagli")}
              handleClickCart={() => console.log("Click carrello")}
            />
          ))}
        </div>
      </section>
    </>
  );
}

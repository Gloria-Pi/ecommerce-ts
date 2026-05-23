// Mostra:

import ECard from "../components/Card/Card";

// lista prodotti ottenuti tramite fetch
// loading iniziale
// gestione errore fetch
// cards responsive

export default function Homepage() {
  return (
    <>
      <section>
        <h2>Homepage</h2>
        <div className="card">
          <ECard
            src={""}
            title={""}
            description={""}
            price={""}
            category={""}
            buttonDetails={""}
            buttonCart={""}
            handleClickDetails={function (): void {}}
            handleClickCart={function (): void {}}
          />
        </div>
      </section>
    </>
  );
}

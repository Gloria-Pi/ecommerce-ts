import "bootstrap/dist/css/bootstrap.min.css";

import "./App.css";
import { Outlet } from "react-router";
import Footer from "./components/Footer/Footer";
import ENavbar from "./components/Navbar/Navbar";
import ProductsProvider from "./contexts/ProductsContext/ProductsProvider";

export default function App() {
  return (
    <>
      <ENavbar />
      <ProductsProvider>
        <Outlet />
      </ProductsProvider>
      <Footer />
    </>
  );
}

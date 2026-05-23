import "bootstrap/dist/css/bootstrap.min.css";

import "./App.css";
import { Outlet } from "react-router";
import Footer from "./components/Footer/Footer";
import ENavbar from "./components/Navbar/Navbar";

export default function App() {
  return (
    <>
      <ENavbar />
      <Outlet />
      <Footer />
    </>
  );
}

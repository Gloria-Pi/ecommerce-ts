import { createBrowserRouter } from "react-router";
import App from "./App";
import ErrorPage from "./pages/ErrorPage/ErrorPage";
import Homepage from "./pages/HomePage/HomePage";
import CartPage from "./pages/CartPage";
import DetailsPage from "./pages/DetailsPage/DetailsPage";
import CreateProduct from "./pages/CreateProduct/CreateProduct";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: Homepage },
      { path: "home", Component: Homepage },
      { path: "cart", Component: CartPage },
      { path: "new", Component: CreateProduct },
      { path: ":productId", Component: DetailsPage },
      //   {
      //     path: "auth",
      //     Component: AuthLayout,
      //     children: [
      //       { path: "login", Component: Login },
      //       { path: "register", Component: Register },
      //     ],
      //   },
      //   {
      //     path: "concerts",
      //     children: [
      //       { index: true, Component: ConcertsHome },
      //       { path: ":city", Component: ConcertsCity },
      //       { path: "trending", Component: ConcertsTrending },
      // ],
      //   },
      { path: "/*", Component: ErrorPage },
    ],
  },
]);

export default router;

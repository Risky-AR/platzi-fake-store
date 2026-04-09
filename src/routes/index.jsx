import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Products from "../pages/Products";
import Profile from "../pages/Profile"; //Import halaman Profile
import Templates from "../Template";
import Categoryproducts from "../pages/CategoryProducts";
import Login from "../pages/Login";
import Cart from "../pages/Cart";
import { auth } from "../middleware/auth";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Templates />,
    children: [
      {
        path: "/",
        element: <App />,
      },
      {
        path: "/products",
        element: <Products />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
      //membbuat path dinamis
      {
        path: "/product/category/:categoryId",
        element: <Categoryproducts />,
      },

      {
        path: "/login",
        element: <Login />,
      },
    ],
  },

  // kelompok halaman yg boleh di akses setelah login
  {
    path: "/",
    element: <Templates />,
    //
    loader: auth,
    children: [
      {
        path: "/cart",
        element: <Cart />,
      },
    ],
  },
]);

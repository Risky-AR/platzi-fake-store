import { Outlet } from "react-router-dom";
import NavbarComponent from "./components/NavbarComponent";
import AuthProvider from "./contexts/AuthContext";
import CartProvider from "./contexts/CartContext";


export default function Template() {
    return (
   <>
   <AuthProvider>
    <CartProvider>
   <NavbarComponent />
        <Outlet />  
    </CartProvider>  
 </AuthProvider>
  </>
    );
}
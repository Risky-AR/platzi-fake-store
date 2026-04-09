import { createContext, useEffect, useState } from "react";

export const CartContext = createContext();

export default function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  function addToCart(product, qty) {
    setCart((prev) => {
      const exist = prev.find((item) => item.id == product.id);
      if (exist) {
        return prev.map((item) => {
          if (item.id == product.id) {
            return { ...item, qty: item.qty + qty };
          } else {
            return item;
          }
        });
      }
      //
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.images ? product.images[0] : "",
          qty: qty,
        },
      ];
    });
  }
  function addQty(productId) {
    setCart((prev) => {
      //
      return prev.map((item) => {
        if (item.id == productId) {
          return { ...item, qty: item.qty + 1 };
        } else {
          return item;
        }
      });
    });
  }

  function minQty(productId) {
    setCart((prev) => {
      //
      return prev.map((item) => {
        if (item.id == productId) {
            if (item.qty > 1) {
            return { ...item, qty: item.qty - 1 }
            } else {
                return item;
            }
        } else {
          return item;
        }
      });
    });
  }
  function deleteProduct(productId) {
    //
    setCart((prev) => prev.filter((item) => item.id != productId));
  }

  function deleteAll () {
    setCart([]);
  }

  useEffect(() => {
    console.log(cart);
  }, [cart]);

  return (
    <div>
      <CartContext.Provider value={{ cart, addToCart , addQty, minQty, deleteProduct, deleteAll}}>
        {children}
      </CartContext.Provider>
    </div>
  );
}

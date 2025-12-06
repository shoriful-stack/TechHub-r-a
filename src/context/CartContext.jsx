import { createContext, useContext } from "react";
import useCart from "../hooks/useCart";

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
    const cartState = useCart();
    return <CartContext.Provider value={cartState}>
        {children}
    </CartContext.Provider>;
};

export const useCartContext = () => useContext(CartContext);

import { useState, useEffect } from "react";
const useCart = () => {
    const [cart, setCart] = useState([]);

    const fetchCart = async () => {
        const response = await fetch("http://localhost:9000/cart");
        const data = await response.json();

        setCart(data.data);
    }

    const addToCart = async (productId) => {
        const response = await fetch("http://localhost:9000/cart", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ productId, quantity: 1 }),
        });

        const data = await response.json();

        setCart(prev => [...prev, data.data]);
    }

    useEffect(() => {
        fetchCart();
    }, [])

    return {
        cart,
        addToCart,
    }
}

export default useCart;
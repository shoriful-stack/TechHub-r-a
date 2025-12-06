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

    const removeFromCart = async (productId) => {
        const response = await fetch(`http://localhost:9000/cart/${productId}`, {
            method: "DELETE"
        })

        if(response.ok){
            setCart(prev => prev.filter(item => item.productId !== productId));
        }
    }

    useEffect(() => {
        fetchCart();
    }, [])

    return {
        cart,
        addToCart,
        removeFromCart
    }
}

export default useCart;
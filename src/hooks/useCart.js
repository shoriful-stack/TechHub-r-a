import { useState, useEffect } from "react";
const useCart = () => {
    const [cart, setCart] = useState([]);
    const baseURL = import.meta.env.VITE_API_URL;

    const fetchCart = async () => {
        const response = await fetch(`${baseURL}/cart`);
        const data = await response.json();

        setCart(data.data);
    }

    const addToCart = async (productId) => {
        const response = await fetch(`${baseURL}/cart`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ productId, quantity: 1 }),
        });

        const data = await response.json();

        setCart(prev => [...prev, data.data]);
    }

    const removeFromCart = async (productId) => {
        const cartItem = cart.find(item => item.productId === productId);
        if (!cartItem) return;

        const response = await fetch(`${baseURL}/cart/${cartItem.id}`, {
            method: "DELETE"
        });

        if (response.ok) {
            setCart(prev => prev.filter(item => item.id !== cartItem.id));
        }
    }


    const updateQuantity = async (cartItemId, newQuantity) => {
        const item = cart.find((c) => c.id === cartItemId);
        if (!item) return;

        const stock = item.product.stock;

        if (newQuantity < 1) return;
        if (newQuantity > stock) {
            alert(`Insufficient Stock. Available: ${stock}`);
            return
        }

        const response = await fetch(`${baseURL}/cart/${cartItemId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ quantity: newQuantity })
        });

        const data = await response.json();

        if (response.ok) {
            setCart(prev =>
                prev.map(item =>
                    item.id === cartItemId ? { ...item, quantity: newQuantity } : item
                )
            );
        } else {
            alert(data.message || "Something went wrong!");
        }
    }

    useEffect(() => {
        fetchCart();
    }, [])

    return {
        cart,
        addToCart,
        removeFromCart,
        updateQuantity
    }
}

export default useCart;
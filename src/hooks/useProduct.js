import { useState, useEffect } from "react";
const useProduct = (params = {}) => {
    const [productData, setProductData] = useState(null);
    const [loading, setLoading] = useState({
        state: false,
        message: ""
    })
    const [error, setError] = useState(null);

    const fetchProductData = async () => {
        try {
            setLoading({
                ...loading,
                state: true,
                message: "Fetching Product Data",
            })

            const query = new URLSearchParams();

            if (params.q && params.q.trim() !== "") query.append("q", params.q);

            if (params.sortBy) query.append("sortBy", params.sortBy);
            if (params.order) query.append("order", params.order);

            if (params.category) query.append("category", params.category);
            if (params.minPrice) query.append("minPrice", params.minPrice);
            if (params.maxPrice) query.append("maxPrice", params.maxPrice);
            if (params.minRating) query.append("minRating", params.minRating);

            let url = "";
            if (params.q && params.q.trim() !== "") {
                url = `http://localhost:9000/products/search?${query.toString()}`;
            } else if (params.category || params.minPrice || params.maxPrice || params.minRating) {
                url = `http://localhost:9000/products/filter?${query.toString()}`;
            } else {
                url = `http://localhost:9000/products`;
            }

            const response = await fetch(url)
            if (!response.ok) {
                const errorMessage = `Fetching products data failed: ${response.status}`;
                throw new Error(errorMessage)
            }

            const data = await response.json();
            setProductData(data);
        } catch (error) {
            setError(error)
        } finally {
            setLoading({
                ...loading,
                state: false,
                message: ""
            })
        }
    }

    useEffect(() => {
        setLoading({
            ...loading,
            state: true,
            message: "Fetching product data..."
        })
        fetchProductData();
    }, [JSON.stringify(params)])

    return {
        productData,
        loading,
        error
    }
}

export default useProduct;
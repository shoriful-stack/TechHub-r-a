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

            let url = "";
            if (params.q && params.q.trim() !== "") {
                const query = new URLSearchParams();

                query.append("q", params.q);

                if (params.sortBy) query.append("sortBy", params.sortBy);
                if (params.order) query.append("order", params.order);

                url = `http://localhost:9000/products/search?${query.toString()}`;
            }
            else {
                const query = new URLSearchParams();

                if (params.sortBy) query.append("sortBy", params.sortBy);
                if (params.order) query.append("order", params.order);

                url = query.toString()
                    ? `http://localhost:9000/products?${query.toString()}`
                    : `http://localhost:9000/products`;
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
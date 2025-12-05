import { useState, useEffect } from "react";
const useProduct = () => {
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

            const response = await fetch("http://localhost:9000/products")
            if(!response.ok){
                const errorMessage = `Fetching products data failed: ${response.status}`;
                throw new Error(errorMessage)
            }

            const data = await response.json();
            setProductData(data?.data);
        } catch(error){
            setError(error)
        } finally{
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
    }, [])

    return {
        productData,
        loading,
        error
    }
}

export default useProduct;
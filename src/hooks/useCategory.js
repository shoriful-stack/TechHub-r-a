import { useState, useEffect } from "react";
const useCategory = () => {
    const [categoryData, setCategoryData] = useState(null);
    const [loading, setLoading] = useState({
        state: false,
        message: ""
    });
    const [error, setError] = useState(null);
    const baseURL = import.meta.env.VITE_API_URL;

    const fetchCategoryData = async () => {
        try{
            setLoading({
                ...loading,
                state: true,
                message: "Fetching category data..."
            })

            const response = await fetch(`${baseURL}/categories`);

            if(!response.ok){
                const errorMessage = `Fetching categories data failed: ${response.status}`
                throw new Error(errorMessage)
            }

            const data = await response.json();
            setCategoryData(data?.data);
        } catch(error) {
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
            message: "Fetching categories data..."
        })
        fetchCategoryData();
    }, [])

    return {
        categoryData,
        loading,
        error
    }
}

export default useCategory;
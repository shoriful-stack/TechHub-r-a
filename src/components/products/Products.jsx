import { useProduct } from "../../hooks"
import Sorting from "./Sorting"
import ProductSkeleton from "../skeletons/ProductSkeleton"
import ProductCard from "./ProductCard"
import useDebounce from "../../hooks/useDebounce"
import { useState } from "react"
export default function Products({ searchValue, filters }) {
    const [sortParams, setSortParams] = useState({
        sortBy: "",
        order: ""
    })

    const queryParams = {
        q: searchValue || "",
        sortBy: sortParams.sortBy,
        order: sortParams.order,

        category: filters.category.join(","),
        minPrice: filters.minPrice,
        maxPrice: filters.maxPrice,
        minRating: filters.minRating
    };

    const { productData, loading } = useProduct(queryParams);
    const products = productData?.data;

    const handleSort = (sortObj) => {
        setSortParams(sortObj)
    }
    return (
        <>
            {/* Products Grid */}
            <div className="md:col-span-3">
                {/* Sorting Options */}
                <div className="flex items-center justify-between mb-6">
                    <p className="text-slate-600">Showing {productData?.count} products</p>
                    <Sorting onSort={handleSort} />
                </div>
                {/* Products Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Product Card */}
                    {loading.state ? (
                        <>
                            <ProductSkeleton />
                            <ProductSkeleton />
                            <ProductSkeleton />
                        </>
                    ) : (
                        products?.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))
                    )}
                </div>
            </div>
        </>
    );
}
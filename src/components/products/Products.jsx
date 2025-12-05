import MacPro from "../../assets/mac-pro-tower.webp"
import HighPerformance from "../../assets/high-performance-banner.avif"
import Workstation from "../../assets/pro-workstation.jpg"
import UltraBook from "../../assets/ultra-thine.jpeg"
import ProWorkstation from "../../assets/pro-workstation.jpg"
import { useProduct } from "../../hooks"
import Sorting from "./Sorting"
import ProductSkeleton from "../skeletons/ProductSkeleton"
import ProductCard from "./ProductCard"
export default function Products() {
    const { productData, loading, error } = useProduct();
    return (
        <>
            {/* Products Grid */}
            <div className="md:col-span-3">
                {/* Sorting Options */}
                <div className="flex items-center justify-between mb-6">
                    <p className="text-slate-600">Showing {productData?.length} products</p>
                    <Sorting />
                </div>
                {/* Products Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Product Card */}
                    {productData?.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                    {/* Product Card 6 - Loading Skeleton */}
                    <ProductSkeleton />
                </div>
            </div>
        </>
    );
}
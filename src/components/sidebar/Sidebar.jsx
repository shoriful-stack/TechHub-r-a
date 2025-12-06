import { useCategory } from "../../hooks";
import CategoryFilter from "./CategoryFilter";
import PriceFilter from "./PriceFilter";
import RatingFilter from "./RatingFilter";

export default function Sidebar({ filters, setFilters }) {
    const { categoryData } = useCategory();
    const clearFilters = () => {
        setFilters({
            category: [],
            minPrice: "",
            maxPrice: "",
            minRating: ""
        });
    };
    return (
        <>
            {/* Sidebar Filters */}
            <div className="md:col-span-1 space-y-4">
                <div className="soft-card p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-slate-900">Filters</h3>
                        <button onClick={clearFilters} className="text-xs text-rose-500 font-semibold cursor-pointer">Clear</button>
                    </div>
                    {/* Category Filter */}
                    <CategoryFilter categories={categoryData} filters={filters} setFilters={setFilters} />
                    {/* Price Filter */}
                    <PriceFilter filters={filters} setFilters={setFilters} />
                    {/* Rating Filter */}
                    <RatingFilter filters={filters} setFilters={setFilters} />
                </div>
            </div>
        </>
    );
}
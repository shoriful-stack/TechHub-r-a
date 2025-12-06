export default function Sorting({ onSort }) {
    const handleChange = (e) => {
        const value = e.target.value;

        if (value === "newest") {
            onSort({ sortBy: "id", order: "asc" });
        }
        else if (value === "oldest") {
            onSort({ sortBy: "id", order: "desc" });
        }
        else if (value === "lowToHigh") {
            onSort({ sortBy: "price", order: "asc" });
        }
        else if (value === "highToLow") {
            onSort({ sortBy: "price", order: "desc" });
        }
    };
    return (
        <div className="flex items-center gap-2">
            <label htmlFor="sort" className="text-sm font-medium text-slate-700">
                Sort by:
            </label>
            <select
                id="sort"
                onChange={handleChange}
                className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 bg-white"
            >
                <option value="newest">Newest</option>
                <option value="oldest">Oldest</option>
                <option value="lowToHigh">Price: Low to High</option>
                <option value="highToLow">Price: High to Low</option>
            </select>
        </div>
    );
}
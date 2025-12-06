export default function CategoryFilter({ categories, filters, setFilters }) {
    const handleCategoryChange = (e) => {
        const name = e.target.value;
        let newCategories = [...filters.category];

        if (e.target.checked) {
            newCategories.push(name);
        } else {
            newCategories = newCategories.filter((c) => c !== name);
        }

        setFilters({
            ...filters,
            category: newCategories
        });
    };
    return (
        <div className="mb-6">
            <h4 className="font-medium text-sm mb-3 text-slate-700">Category</h4>
            <div className="space-y-2">
                {categories?.map((category) => (
                    <label key={category.id} className="flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            value={category.name}
                            checked={filters.category.includes(category.name)}
                            onChange={handleCategoryChange}
                            className="w-4 h-4 text-rose-500 rounded border-slate-300"
                        />
                        <span className="ml-3 text-sm text-slate-700">{category.name}</span>
                    </label>
                ))}
            </div>
        </div>
    );
}
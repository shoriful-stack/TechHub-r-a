export default function RatingFilter({ filters, setFilters }) {
    const handleRating = (rate) => {
        setFilters({
            ...filters,
            minRating: rate
        });
    };
    return (
        <div>
            <h4 className="font-medium text-sm mb-3 text-slate-700">Rating</h4>
            <div className="space-y-2">
                <label className="flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        checked={filters.minRating === 4.5}
                        onChange={() => handleRating(4.5)}
                        className="w-4 h-4 text-rose-500 rounded border-slate-300"
                    />
                    <span className="ml-3 text-sm text-slate-700">4.5 ⭐ &amp; up</span>
                </label>
                <label className="flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        checked={filters.minRating === 4.0}
                        onChange={() => handleRating(4.0)}
                        className="w-4 h-4 text-rose-500 rounded border-slate-300"
                    />
                    <span className="ml-3 text-sm text-slate-700">4.0 ⭐ &amp; up</span>
                </label>
                <label className="flex items-center cursor-pointer">
                    <input
                        type="checkbox"
                        checked={filters.minRating === 3.5}
                        onChange={() => handleRating(3.5)}
                        className="w-4 h-4 text-rose-500 rounded border-slate-300"
                    />
                    <span className="ml-3 text-sm text-slate-700">3.5 ⭐ &amp; up</span>
                </label>
            </div>
        </div>
    );
}
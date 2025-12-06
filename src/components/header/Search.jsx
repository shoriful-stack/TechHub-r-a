import SearchSvg from "../icons/SearchSvg";

export default function Search({ searchValue, onSearchChange }) {
    return (
        <div className="hidden sm:block">
            <div className="flex items-center gap-2 px-3 py-2 rounded-full border border-slate-200 bg-white shadow-sm">
                <SearchSvg />
                <input
                    type="text"
                    placeholder="Search laptops, GPUs, desktops..."
                    value={searchValue}
                    onChange={onSearchChange}
                    className="bg-transparent text-sm placeholder:text-slate-400 focus:outline-none w-64"
                />
            </div>
        </div>
    );
}
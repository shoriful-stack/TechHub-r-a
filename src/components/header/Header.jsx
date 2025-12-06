import useDebounce from "../../hooks/useDebounce";
import CartMenu from "../cart/CartMenu";
import Navbar from "./Navbar";
import Search from "./Search";
import { useState } from "react";

export default function Header({ onSearch, onNavigate }) {
    const [inputValue, setInputValue] = useState("");

    const debouncedSearch = useDebounce((value) => {
        onSearch(value);
    }, 500);

    const handleChange = (e) => {
        const value = e.target.value;
        setInputValue(value);
        debouncedSearch(value);
    }
    return (
        <>
            {/* Navbar */}
            <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Navbar />
                    <div className="flex items-center gap-3">
                        <Search searchValue={inputValue} onSearchChange={handleChange} />
                        <CartMenu onNavigate={onNavigate} />
                    </div>
                </div>
            </nav>
        </>
    );
}
import useDebounce from "../../hooks/useDebounce";
import Cart from "./Cart";
import Navbar from "./Navbar";
import Search from "./Search";

export default function Header() {

    return (
        <>
            {/* Navbar */}
            <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
                <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
                    <Navbar />
                    <div className="flex items-center gap-3">
                        <Search/>
                        <Cart />
                    </div>
                </div>
            </nav>
        </>
    );
}
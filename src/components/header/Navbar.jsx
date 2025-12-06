export default function Navbar() {
    return (
        <>
            <div className="flex items-center gap-4">
                <div className="h-10 w-10 rounded-full bg-linear-to-br from-rose-400 to-orange-300 flex items-center justify-center text-white font-bold">
                    TH
                </div>
                <div className="flex flex-col">
                    <a
                        href="#"
                        className="text-xl font-semibold text-slate-900 tracking-tight"
                    >
                        TechHub
                    </a>
                    <span className="text-xs text-slate-500">
                        Gear for builders &amp; dreamers
                    </span>
                </div>
            </div>
            <div className="hidden md:flex items-center gap-6 text-sm">
                <a href="#" className="text-slate-700 hover:text-slate-900">
                    Products
                </a>
                <a href="#" className="text-slate-700 hover:text-slate-900">
                    About
                </a>
                <a href="#" className="text-slate-700 hover:text-slate-900">
                    Support
                </a>
            </div>
        </>
    );
}
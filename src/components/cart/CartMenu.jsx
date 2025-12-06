import { useCartContext } from "../../context/CartContext";
import CartSvg from "../icons/CartSvg";

export default function CartMenu({ onNavigate }) {
    const { cart } = useCartContext();
    return (
        <button
            onClick={() => onNavigate("cart")}
            className="relative flex items-center gap-2 px-3 py-2 rounded-full border border-slate-200 bg-white shadow-sm hover:border-rose-300 cursor-pointer"
        >
            <CartSvg />
            <span className="text-sm font-semibold text-slate-900">Cart</span>
            <span className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-rose-500 text-white text-xs font-bold flex items-center justify-center shadow">
                {cart.length}
            </span>
        </button>
    );
}
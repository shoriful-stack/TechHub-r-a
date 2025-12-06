import { useCartContext } from "../../context/CartContext";
import RightArrow from "../icons/RightArrow";
import CartItemCard from "./CartItemCard";
import Checkout from "./Checkout";

export default function Cart({ onNavigate }) {
    const { cart } = useCartContext();
    return (
        <main className="max-w-6xl mx-auto px-4 py-10 space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm text-slate-500 font-semibold uppercase tracking-wide">
                        Your bag
                    </p>
                    <h1 className="text-3xl font-semibold text-slate-900">Shopping Cart</h1>
                </div>
                <button
                    onClick={() => onNavigate("home")}
                    className="text-sm font-semibold text-rose-500 hover:text-rose-600 flex items-center gap-2 cursor-pointer"
                >
                    <span>Continue shopping</span>
                    <RightArrow />
                </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2">
                    <div className="space-y-4">
                        {cart.length === 0 ? (
                            <p className="text-slate-500 text-lg">Your cart is empty.</p>
                        ) : (
                            cart.map((item) => (
                                <CartItemCard key={item.id} item={item} />
                            ))
                        )}
                    </div>
                </div>
                {/* Checkout Form */}
                <Checkout cart={cart} />
            </div>
        </main>
    );
}
import { useCartContext } from "../../context/CartContext";
import { generateSKU } from "../../utils/generateSKU";
import CrossSvg from "../icons/CrossSvg";

export default function CartItemCard({ item }) {
    const { updateQuantity, removeFromCart } = useCartContext();
    const product = item.product;
    const sku = generateSKU(product.title, product.id);
    const baseURl = import.meta.env.VITE_API_URL;
    return (
        <div className="soft-card p-4 flex gap-4">
            <img
                src={`${baseURl}/${product.image}`}
                alt="Apple Mac Pro"
                className="w-24 h-24 object-cover rounded-lg bg-slate-100"
            />
            <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between gap-2">
                    <div>
                        <h3 className="font-semibold text-lg text-slate-900">
                            {product.title}
                        </h3>
                        <p className="text-slate-500 text-sm">
                            SKU: {sku} · {product.title}
                        </p>
                    </div>
                    <button
                        className="text-slate-400 hover:text-rose-500 cursor-pointer"
                        aria-label="Remove"
                        onClick={() => removeFromCart(item.id)}
                    >
                        <CrossSvg />
                    </button>
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <button
                            className="h-8 w-8 rounded-full border border-slate-200 flex items-center justify-center hover:border-rose-300"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                            −
                        </button>
                        <span className="text-sm font-semibold">{item.quantity}</span>
                        <button
                            className="h-8 w-8 rounded-full border border-slate-200 flex items-center justify-center hover:border-rose-300"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                            +
                        </button>
                    </div>
                    <span className="text-2xl font-bold text-slate-900">${product.price}</span>
                </div>
            </div>
        </div>
    );
}
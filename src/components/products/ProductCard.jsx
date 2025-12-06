import { useCartContext } from "../../context/CartContext";

export default function ProductCard({ product }) {
    const { cart, addToCart, removeFromCart } = useCartContext();
    const isInCart = cart.some(item => item.productId === product.id)

    const { image, title, rating_rate, rating_count, createdAt, price, description, stock } = product;
    const baseURL = import.meta.env.VITE_API_URL;
    return (
        <div className="soft-card overflow-hidden hover:-translate-y-1 transition-all">
            <div className="aspect-square bg-linear-to-br from-slate-100 via-white to-rose-50 flex items-center justify-center">
                <img
                    src={`${baseURL}/${image}`}
                    alt={title}
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg text-slate-900 line-clamp-2">
                        {title}
                    </h3>
                </div>
                <div className="flex items-center gap-2 text-sm">
                    <span className="text-amber-500">⭐ {rating_rate}</span>
                    <span className="text-slate-500">({rating_count} reviews)</span>
                </div>
                {/* create date */}
                <p className="text-slate-500 text-sm">
                    Upload on: <span className="font-semibold">{new Date(createdAt).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                    })}</span>
                </p>
                <p className="text-slate-600 text-sm line-clamp-2">
                    {description}
                </p>
                <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-slate-900">${price}</span>
                    <span className="text-sm text-emerald-600 font-medium">
                        In Stock ({stock})
                    </span>
                </div>
                {isInCart ? (
                    <button
                        onClick={() => removeFromCart(product.id)}
                        className="w-full py-2.5 bg-rose-500 text-white rounded-lg font-semibold cursor-pointer"
                    >
                        Remove From Cart
                    </button>
                ) : (
                    <button
                        onClick={() => addToCart(product.id)}
                        className="w-full py-2.5 button-primary rounded-lg font-semibold cursor-pointer"
                    >
                        Add to Cart
                    </button>
                )}
            </div>
        </div>
    );
}
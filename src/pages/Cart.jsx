import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import { useCart } from '../context/CartContext';

const CartItem = ({ item }) => {
    const { updateQuantity, removeFromCart } = useCart();
    const priceInRupees = Math.round(item.price * 84);

    return (
        <div className="card p-4 flex gap-4 items-center animate-fade-in">
            <div className="w-20 h-20 rounded-xl flex-shrink-0 overflow-hidden"
                style={{ background: 'var(--color-primary-light)' }}>
                <img src={item.thumbnail} alt={item.title}
                    className="w-full h-full object-contain p-2" />
            </div>

            <div className="flex-1 min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide mb-0.5" style={{ color: 'var(--color-primary)' }}>
                    {item.category}
                </p>
                <h3 className="font-semibold text-sm line-clamp-2 leading-snug" style={{ color: 'var(--color-text)' }}>
                    {item.title}
                </h3>
                <p className="text-sm font-bold mt-1" style={{ color: 'var(--color-text)' }}>
                    Rs. {priceInRupees}
                </p>
            </div>

            <div className="flex flex-col items-end gap-3 flex-shrink-0">
                <div className="flex items-center gap-2 rounded-lg px-3 py-1 border"
                    style={{ borderColor: 'var(--color-border)', background: 'var(--color-bg)' }}>
                    <button onClick={() => updateQuantity(item.id, -1)}
                        className="w-6 h-6 flex items-center justify-center">
                        <Minus size={13} style={{ color: 'var(--color-primary)' }} />
                    </button>
                    <span className="w-6 text-center text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                        {item.quantity}
                    </span>
                    <button onClick={() => updateQuantity(item.id, 1)}
                        className="w-6 h-6 flex items-center justify-center">
                        <Plus size={13} style={{ color: 'var(--color-primary)' }} />
                    </button>
                </div>

                <p className="text-sm font-bold" style={{ color: 'var(--color-text)' }}>
                    Rs. {Math.round(priceInRupees * item.quantity)}
                </p>

                <button onClick={() => removeFromCart(item.id)}
                    className="p-1.5 rounded-lg"
                    style={{ color: '#ef4444', background: '#fee2e2' }}>
                    <Trash2 size={14} />
                </button>
            </div>
        </div>
    );
};

const Cart = () => {
    const { cart, cartTotal, cartCount, clearCart } = useCart();
    const totalInRupees = Math.round(cartTotal * 84);
    const shippingFree = totalInRupees >= 4000;
    const shippingCost = shippingFree ? 0 : 299;

    if (cart.length === 0) {
        return (
            <DashboardLayout>
                <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-fade-in">
                    <div className="w-24 h-24 rounded-2xl flex items-center justify-center mb-6"
                        style={{ background: 'var(--color-primary-light)' }}>
                        <ShoppingBag size={40} style={{ color: 'var(--color-primary)' }} />
                    </div>
                    <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--color-text)' }}>Your cart is empty</h2>
                    <p className="text-sm mb-6" style={{ color: 'var(--color-muted)' }}>
                        Discover our skincare collection and add some items.
                    </p>
                    <Link to="/products" className="btn-primary">
                        Browse Products <ArrowRight size={16} />
                    </Link>
                </div>
            </DashboardLayout>
        );
    }

    return (
        <DashboardLayout>
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>My Cart</h1>
                    <p className="text-sm" style={{ color: 'var(--color-muted)' }}>
                        {cartCount} item{cartCount !== 1 ? 's' : ''} in your cart
                    </p>
                </div>
                <button onClick={clearCart} className="btn-secondary text-sm !px-4 !py-2"
                    style={{ color: '#ef4444', borderColor: '#ef4444', background: '#fee2e2' }}>
                    <Trash2 size={15} /> Clear All
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-3">
                    {cart.map(item => <CartItem key={item.id} item={item} />)}
                </div>

                <div className="lg:col-span-1">
                    <div className="card p-6 sticky top-6">
                        <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--color-text)' }}>Order Summary</h2>

                        <div className="space-y-3 mb-4">
                            {cart.map(item => (
                                <div key={item.id} className="flex justify-between text-sm">
                                    <span className="truncate max-w-[170px]" style={{ color: 'var(--color-muted)' }}>
                                        {item.title.slice(0, 22)}{item.title.length > 22 ? '...' : ''} x {item.quantity}
                                    </span>
                                    <span className="font-medium flex-shrink-0" style={{ color: 'var(--color-text)' }}>
                                        Rs. {Math.round(item.price * 84 * item.quantity)}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="border-t pt-4 mb-6" style={{ borderColor: 'var(--color-border)' }}>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm" style={{ color: 'var(--color-muted)' }}>Subtotal</span>
                                <span className="font-semibold" style={{ color: 'var(--color-text)' }}>Rs. {totalInRupees}</span>
                            </div>
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-sm" style={{ color: 'var(--color-muted)' }}>Shipping</span>
                                <span className="text-sm font-semibold" style={{ color: shippingFree ? '#22c55e' : 'var(--color-text)' }}>
                                    {shippingFree ? 'FREE' : `Rs. ${shippingCost}`}
                                </span>
                            </div>
                            <div className="flex justify-between items-center pt-3 border-t" style={{ borderColor: 'var(--color-border)' }}>
                                <span className="font-bold" style={{ color: 'var(--color-text)' }}>Total</span>
                                <span className="text-xl font-bold" style={{ color: 'var(--color-primary)' }}>
                                    Rs. {totalInRupees + shippingCost}
                                </span>
                            </div>
                        </div>

                        {!shippingFree && (
                            <p className="text-xs text-center mb-4 px-2 py-2 rounded-lg"
                                style={{ color: '#92400e', background: '#fef3c7' }}>
                                Add Rs. {4000 - totalInRupees} more for free shipping
                            </p>
                        )}

                        <button className="btn-primary w-full">
                            Proceed to Checkout
                        </button>

                        <Link to="/products" className="block text-center text-sm mt-3 font-medium"
                            style={{ color: 'var(--color-primary)' }}>
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Cart;

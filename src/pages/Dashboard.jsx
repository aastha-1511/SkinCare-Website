import { Link } from 'react-router-dom';
import { ShoppingBag, ShoppingCart, User, TrendingUp, Package, ArrowRight } from 'lucide-react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const StatCard = ({ icon: Icon, label, value, color, bg }) => (
    <div className="card p-5 flex items-center gap-4 animate-fade-in">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: bg }}>
            <Icon size={22} style={{ color }} />
        </div>
        <div>
            <p className="text-xs font-medium" style={{ color: 'var(--color-muted)' }}>{label}</p>
            <p className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>{value}</p>
        </div>
    </div>
);

const QuickCard = ({ to, icon: Icon, title, desc, bg, iconColor }) => (
    <Link to={to}
        className="card p-6 flex items-start gap-4 transition-transform duration-200 group">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: bg }}>
            <Icon size={22} style={{ color: iconColor }} />
        </div>
        <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-sm mb-1" style={{ color: 'var(--color-text)' }}>{title}</h3>
            <p className="text-xs" style={{ color: 'var(--color-muted)' }}>{desc}</p>
        </div>
        <ArrowRight size={18} className="flex-shrink-0 group-hover:translate-x-1 transition-transform"
            style={{ color: 'var(--color-muted)' }} />
    </Link>
);

const Dashboard = () => {
    const { user } = useAuth();
    const { cart, cartCount, cartTotal } = useCart();

    const stats = [
        { icon: ShoppingCart, label: 'Cart Items', value: cartCount, color: '#ec4899', bg: '#fce7f3' },
        { icon: TrendingUp, label: 'Cart Value', value: `Rs. ${Math.round(cartTotal * 84)}`, color: '#8b5cf6', bg: '#ede9fe' },
        { icon: Package, label: 'Unique Products', value: cart.length, color: '#f59e0b', bg: '#fef3c7' },
        { icon: User, label: 'Member Status', value: 'Gold', color: '#10b981', bg: '#d1fae5' },
    ];

    const quickLinks = [
        {
            to: '/products', icon: ShoppingBag, title: 'Browse Products',
            desc: 'Explore our curated skincare collection',
            bg: '#fce7f3', iconColor: '#ec4899',
        },
        {
            to: '/cart', icon: ShoppingCart, title: 'My Cart',
            desc: `${cartCount} item${cartCount !== 1 ? 's' : ''} waiting for checkout`,
            bg: '#ede9fe', iconColor: '#8b5cf6',
        },
        {
            to: '/profile', icon: User, title: 'My Profile',
            desc: 'Manage your account details',
            bg: '#fef3c7', iconColor: '#f59e0b',
        },
    ];

    return (
        <DashboardLayout>
            {/* Header */}
            <div className="mb-8">
                <p className="text-xs font-medium mb-1" style={{ color: 'var(--color-muted)' }}>
                    {new Date().toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric' })}
                </p>
                <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>
                    Welcome back, {user?.name?.split(' ')[0]}
                </h1>
                <p className="text-sm mt-1" style={{ color: 'var(--color-muted)' }}>
                    Here's what's happening with your GlowShop account today.
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {stats.map(stat => <StatCard key={stat.label} {...stat} />)}
            </div>

            {/* Quick Actions */}
            <div className="mb-8">
                <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--color-text)' }}>Quick Actions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {quickLinks.map(link => <QuickCard key={link.to} {...link} />)}
                </div>
            </div>

            {/* Banner */}
            <div className="rounded-2xl p-8" style={{ background: '#fce7f3' }}>
                <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: '#be185d' }}>Exclusive Offer</p>
                <h3 className="text-2xl font-bold mb-3" style={{ color: '#9d174d' }}>
                    Discover Your Perfect Skincare Routine
                </h3>
                <p className="text-sm mb-4" style={{ color: '#be185d' }}>
                    Shop from 100+ premium products with free shipping on orders over Rs. 4000.
                </p>
                <Link to="/products" className="btn-primary inline-flex">
                    Shop Now <ArrowRight size={16} />
                </Link>
            </div>
        </DashboardLayout>
    );
};

export default Dashboard;

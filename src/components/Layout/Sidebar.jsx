import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard, ShoppingBag, ShoppingCart, User,
    LogOut, Menu, X, Sun, Moon, Clock
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';

const navItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/products', label: 'Products', icon: ShoppingBag },
    { to: '/cart', label: 'Cart', icon: ShoppingCart },
    { to: '/profile', label: 'Profile', icon: User },
];

const SidebarContent = ({ onClose }) => {
    const { user, logout, formatTimeLeft, sessionTimeLeft } = useAuth();
    const { cartCount } = useCart();
    const { dark, toggleTheme } = useTheme();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
        if (onClose) onClose();
    };

    const sessionPct = Math.min((sessionTimeLeft / (5 * 60 * 1000)) * 100, 100);
    const sessionColor = sessionTimeLeft < 60000 ? '#ef4444' : sessionTimeLeft < 120000 ? '#f59e0b' : 'var(--color-primary)';

    return (
        <div className="flex flex-col h-full" style={{ background: 'var(--color-surface)' }}>
            {/* Logo */}
            <div className="p-5 border-b" style={{ borderColor: 'var(--color-border)' }}>
                <div className="flex items-center gap-2">
                    <img src="/logo.png" alt="GlowShop" className="h-10 w-auto object-contain" />
                </div>
            </div>

            {/* User Info */}
            <div className="mx-4 mt-4 p-4 rounded-xl" style={{ background: 'var(--color-primary-light)' }}>
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                        style={{ background: '#ec4899' }}>
                        {user?.name?.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                        <p className="font-semibold text-sm truncate" style={{ color: 'var(--color-text)' }}>{user?.name}</p>
                        <p className="text-xs truncate" style={{ color: 'var(--color-muted)' }}>{user?.email}</p>
                    </div>
                </div>

                {/* Session timer */}
                <div className="mt-3">
                    <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-1">
                            <Clock size={11} style={{ color: sessionColor }} />
                            <span className="text-xs font-medium" style={{ color: sessionColor }}>Session</span>
                        </div>
                        <span className="text-xs font-bold" style={{ color: sessionColor }}>{formatTimeLeft()}</span>
                    </div>
                    <div className="w-full h-1.5 rounded-full" style={{ background: 'var(--color-border)' }}>
                        <div className="h-1.5 rounded-full transition-all duration-1000"
                            style={{ width: `${sessionPct}%`, background: sessionColor }} />
                    </div>
                </div>
            </div>

            {/* Nav Links */}
            <nav className="flex-1 px-4 mt-4 space-y-1 overflow-y-auto scrollbar-thin">
                {navItems.map(({ to, label, icon: Icon }) => (
                    <NavLink
                        key={to}
                        to={to}
                        onClick={onClose}
                        className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                    >
                        <Icon size={20} />
                        <span>{label}</span>
                        {to === '/cart' && cartCount > 0 && (
                            <span className="ml-auto text-xs font-bold px-2 py-0.5 rounded-full text-white"
                                style={{ background: 'var(--color-primary)' }}>
                                {cartCount}
                            </span>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* Bottom actions */}
            <div className="p-4 space-y-2 border-t" style={{ borderColor: 'var(--color-border)' }}>
                <button onClick={toggleTheme} className="sidebar-link w-full">
                    {dark ? <Sun size={20} /> : <Moon size={20} />}
                    <span>{dark ? 'Light Mode' : 'Dark Mode'}</span>
                </button>
                <button onClick={handleLogout} className="sidebar-link w-full"
                    style={{ color: '#ef4444' }}>
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
};

const Sidebar = () => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const { cartCount } = useCart();

    return (
        <>
            {/* Desktop sidebar */}
            <aside className="hidden md:flex flex-col w-64 fixed left-0 top-0 h-full border-r z-20"
                style={{ borderColor: 'var(--color-border)', background: 'var(--color-surface)' }}>
                <SidebarContent />
            </aside>

            {/* Mobile top bar */}
            <div className="md:hidden fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-4 h-14 border-b"
                style={{ background: 'var(--color-surface)', borderColor: 'var(--color-border)' }}>
                <div className="flex items-center gap-2">
                    <img src="/logo.png" alt="GlowShop" className="h-9 w-auto object-contain" />
                </div>
                <div className="flex items-center gap-3">
                    <NavLink to="/cart" className="relative">
                        <ShoppingCart size={22} style={{ color: 'var(--color-muted)' }} />
                        {cartCount > 0 && <span className="badge">{cartCount}</span>}
                    </NavLink>
                    <button onClick={() => setMobileOpen(true)}>
                        <Menu size={24} style={{ color: 'var(--color-text)' }} />
                    </button>
                </div>
            </div>

            {/* Mobile drawer overlay */}
            {mobileOpen && (
                <div className="md:hidden fixed inset-0 z-40 flex">
                    <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
                    <div className="relative w-72 h-full animate-slide-in">
                        <button onClick={() => setMobileOpen(false)}
                            className="absolute top-4 right-4 z-50 p-1 rounded-full"
                            style={{ background: 'var(--color-border)' }}>
                            <X size={18} style={{ color: 'var(--color-text)' }} />
                        </button>
                        <SidebarContent onClose={() => setMobileOpen(false)} />
                    </div>
                </div>
            )}
        </>
    );
};

export default Sidebar;

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const [form, setForm] = useState({ email: '', password: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await login(form.email, form.password);
            navigate('/dashboard');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex" style={{ background: 'var(--color-bg)' }}>
            {/* Left: Decorative panel */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center p-12"
                style={{ background: '#fce7f3' }}>
                <div className="text-center max-w-sm">
                    <img src="/logo.png" alt="GlowShop" className="h-40 w-auto object-contain mx-auto mb-4" />
                    <p className="text-base font-medium mb-2" style={{ color: '#9d174d' }}>Your Beauty Destination</p>
                    <p className="text-sm" style={{ color: '#be185d' }}>
                        Discover premium skincare and beauty products curated just for you.
                    </p>
                </div>
            </div>

            {/* Right: Login form */}
            <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
                <div className="w-full max-w-md animate-fade-in">
                    {/* Mobile logo */}
                    <div className="lg:hidden flex items-center gap-2 mb-8">
                        <img src="/logo.png" alt="GlowShop" className="h-12 w-auto object-contain" />
                    </div>

                    <h1 className="text-2xl font-bold mb-1" style={{ color: 'var(--color-text)' }}>Welcome back</h1>
                    <p className="text-sm mb-8" style={{ color: 'var(--color-muted)' }}>Sign in to your account to continue</p>

                    {error && (
                        <div className="mb-5 p-3 rounded-xl text-sm font-medium"
                            style={{ background: '#fee2e2', color: '#dc2626', border: '1px solid #fca5a5' }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text)' }}>
                                Email Address
                            </label>
                            <input
                                type="email"
                                required
                                value={form.email}
                                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                                placeholder="you@example.com"
                                className="input-field"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text)' }}>
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    value={form.password}
                                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                                    placeholder="Enter your password"
                                    className="input-field pr-10"
                                />
                                <button type="button"
                                    onClick={() => setShowPassword(p => !p)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2"
                                    style={{ color: 'var(--color-muted)' }}>
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </div>

                        <button type="submit" disabled={loading} className="btn-primary w-full">
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : 'Sign In'}
                        </button>
                    </form>

                    <p className="text-center text-sm mt-6" style={{ color: 'var(--color-muted)' }}>
                        Don't have an account?{' '}
                        <Link to="/register" className="font-semibold" style={{ color: 'var(--color-primary)' }}>
                            Create one
                        </Link>
                    </p>

                    <div className="mt-6 p-3 rounded-xl text-xs" style={{ background: 'var(--color-primary-light)', color: 'var(--color-muted)' }}>
                        <strong>New here?</strong> Register first, then login with your credentials.
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const passwordStrength = (pw) => {
        let score = 0;
        if (pw.length >= 8) score++;
        if (/[A-Z]/.test(pw)) score++;
        if (/[0-9]/.test(pw)) score++;
        if (/[^A-Za-z0-9]/.test(pw)) score++;
        return score;
    };

    const strength = passwordStrength(form.password);
    const strengthColors = ['#ef4444', '#f59e0b', '#3b82f6', '#22c55e'];
    const strengthLabels = ['Weak', 'Fair', 'Good', 'Strong'];

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (form.password !== form.confirm) {
            setError('Passwords do not match.');
            return;
        }
        if (form.password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }
        setLoading(true);
        try {
            await register(form.name, form.email, form.password);
            navigate('/login');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex" style={{ background: 'var(--color-bg)' }}>
            {/* Left decorative panel */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center p-12"
                style={{ background: '#fce7f3' }}>
                <div className="text-center max-w-sm">
                    <img src="/logo.png" alt="GlowShop" className="h-40 w-auto object-contain mx-auto mb-4" />
                    <p className="text-sm max-w-xs" style={{ color: '#be185d' }}>
                        Create your account and start exploring premium skincare products today.
                    </p>

                    <div className="mt-8 space-y-3 text-left w-full max-w-xs">
                        {['Free shipping on orders over Rs. 4000', 'Exclusive member discounts', '5-star customer service'].map(feat => (
                            <div key={feat} className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ background: '#ec4899' }} />
                                <span className="text-sm font-medium" style={{ color: '#9d174d' }}>{feat}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Right: Registration form */}
            <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
                <div className="w-full max-w-md animate-fade-in">
                    <div className="lg:hidden flex items-center gap-2 mb-8">
                        <img src="/logo.png" alt="GlowShop" className="h-12 w-auto object-contain" />
                    </div>

                    <h1 className="text-2xl font-bold mb-1" style={{ color: 'var(--color-text)' }}>Create account</h1>
                    <p className="text-sm mb-8" style={{ color: 'var(--color-muted)' }}>Fill in your details to get started</p>

                    {error && (
                        <div className="mb-5 p-3 rounded-xl text-sm font-medium"
                            style={{ background: '#fee2e2', color: '#dc2626', border: '1px solid #fca5a5' }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text)' }}>Full Name</label>
                            <input type="text" required value={form.name}
                                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                placeholder="Jane Doe" className="input-field" />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text)' }}>Email Address</label>
                            <input type="email" required value={form.email}
                                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                                placeholder="you@example.com" className="input-field" />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text)' }}>Password</label>
                            <div className="relative">
                                <input type={showPassword ? 'text' : 'password'} required value={form.password}
                                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                                    placeholder="Min. 6 characters" className="input-field pr-10" />
                                <button type="button" onClick={() => setShowPassword(p => !p)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-muted)' }}>
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            {form.password && (
                                <div className="mt-2">
                                    <div className="flex gap-1 mb-1">
                                        {[0, 1, 2, 3].map(i => (
                                            <div key={i} className="h-1 flex-1 rounded-full transition-all duration-300"
                                                style={{ background: i < strength ? strengthColors[strength - 1] : 'var(--color-border)' }} />
                                        ))}
                                    </div>
                                    <p className="text-xs" style={{ color: strengthColors[strength - 1] }}>
                                        {strength > 0 ? strengthLabels[strength - 1] : ''}
                                    </p>
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text)' }}>Confirm Password</label>
                            <input type="password" required value={form.confirm}
                                onChange={e => setForm(f => ({ ...f, confirm: e.target.value }))}
                                placeholder="Confirm your password" className="input-field" />
                        </div>

                        <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : 'Create Account'}
                        </button>
                    </form>

                    <p className="text-center text-sm mt-6" style={{ color: 'var(--color-muted)' }}>
                        Already have an account?{' '}
                        <Link to="/login" className="font-semibold" style={{ color: 'var(--color-primary)' }}>Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;

import { useState } from 'react';
import { Save, Eye, EyeOff } from 'lucide-react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import { getUsers } from '../utils/auth';

const Profile = () => {
    const { user, updateProfile } = useAuth();
    const [form, setForm] = useState({
        name: user?.name || '',
        email: user?.email || '',
        password: '',
        newPassword: '',
        confirmPassword: '',
    });
    const [showPw, setShowPw] = useState(false);
    const [editing, setEditing] = useState(false);
    const [error, setError] = useState('');
    const [saving, setSaving] = useState(false);

    const handleSave = async (e) => {
        e.preventDefault();
        setError('');

        if (form.newPassword) {
            if (form.newPassword.length < 6) {
                setError('New password must be at least 6 characters.');
                return;
            }
            if (form.newPassword !== form.confirmPassword) {
                setError('New passwords do not match.');
                return;
            }
            const users = getUsers();
            const found = users.find(u => u.email === user.email);
            if (!found || found.password !== form.password) {
                setError('Current password is incorrect.');
                return;
            }
        }

        setSaving(true);
        await new Promise(r => setTimeout(r, 600));

        const updates = {
            name: form.name.trim(),
            email: form.email.trim(),
        };
        if (form.newPassword) updates.password = form.newPassword;

        updateProfile(user.email, updates);
        setForm(f => ({ ...f, password: '', newPassword: '', confirmPassword: '' }));
        setEditing(false);
        setSaving(false);
    };

    const initials = user?.name?.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

    return (
        <DashboardLayout>
            <div className="max-w-2xl mx-auto animate-fade-in">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold" style={{ color: 'var(--color-text)' }}>My Profile</h1>
                    <p className="text-sm" style={{ color: 'var(--color-muted)' }}>Manage your personal information</p>
                </div>

                {/* Avatar card */}
                <div className="card p-6 mb-6 flex items-center gap-5">
                    <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0"
                        style={{ background: '#ec4899' }}>
                        {initials}
                    </div>
                    <div>
                        <h2 className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>{user?.name}</h2>
                        <p className="text-sm" style={{ color: 'var(--color-muted)' }}>{user?.email}</p>
                        <span className="inline-block mt-2 text-xs font-semibold px-3 py-1 rounded-lg"
                            style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)' }}>
                            Gold Member
                        </span>
                    </div>
                    {!editing && (
                        <button onClick={() => setEditing(true)} className="btn-secondary ml-auto text-sm">
                            Edit Profile
                        </button>
                    )}
                </div>

                {/* Form card */}
                <div className="card p-6">
                    <h3 className="font-bold mb-5" style={{ color: 'var(--color-text)' }}>
                        {editing ? 'Edit Information' : 'Account Details'}
                    </h3>

                    {error && (
                        <div className="mb-4 p-3 rounded-xl text-sm font-medium"
                            style={{ background: '#fee2e2', color: '#dc2626', border: '1px solid #fca5a5' }}>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSave} className="space-y-5">
                        <div>
                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text)' }}>Full Name</label>
                            <input
                                type="text"
                                value={form.name}
                                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                                disabled={!editing}
                                className="input-field"
                                style={{ opacity: editing ? 1 : 0.7 }}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text)' }}>Email Address</label>
                            <input
                                type="email"
                                value={form.email}
                                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                                disabled={!editing}
                                className="input-field"
                                style={{ opacity: editing ? 1 : 0.7 }}
                            />
                        </div>

                        {editing && (
                            <>
                                <div className="pt-2 border-t" style={{ borderColor: 'var(--color-border)' }}>
                                    <p className="text-sm font-bold mb-4" style={{ color: 'var(--color-text)' }}>
                                        Change Password <span className="font-normal text-xs" style={{ color: 'var(--color-muted)' }}>(optional)</span>
                                    </p>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text)' }}>Current Password</label>
                                            <div className="relative">
                                                <input type={showPw ? 'text' : 'password'} value={form.password}
                                                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                                                    placeholder="Enter current password" className="input-field pr-10" />
                                                <button type="button" onClick={() => setShowPw(p => !p)}
                                                    className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-muted)' }}>
                                                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                                                </button>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text)' }}>New Password</label>
                                            <input type="password" value={form.newPassword}
                                                onChange={e => setForm(f => ({ ...f, newPassword: e.target.value }))}
                                                placeholder="Min. 6 characters" className="input-field" />
                                        </div>

                                        <div>
                                            <label className="block text-sm font-semibold mb-2" style={{ color: 'var(--color-text)' }}>Confirm New Password</label>
                                            <input type="password" value={form.confirmPassword}
                                                onChange={e => setForm(f => ({ ...f, confirmPassword: e.target.value }))}
                                                placeholder="Repeat new password" className="input-field" />
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-3 pt-2">
                                    <button type="submit" disabled={saving} className="btn-primary flex-1">
                                        {saving ? (
                                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        ) : (
                                            <><Save size={16} /> Save Changes</>
                                        )}
                                    </button>
                                    <button type="button"
                                        onClick={() => { setEditing(false); setError(''); setForm(f => ({ ...f, password: '', newPassword: '', confirmPassword: '' })); }}
                                        className="btn-secondary">
                                        Cancel
                                    </button>
                                </div>
                            </>
                        )}
                    </form>
                </div>
            </div>
        </DashboardLayout>
    );
};

export default Profile;

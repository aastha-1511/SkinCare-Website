import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getSession, createSession, clearSession, findUser, saveUser, emailExists, updateUserInStorage, getSessionTimeLeft } from '../utils/auth';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [sessionTimeLeft, setSessionTimeLeft] = useState(0);

    // Load session on mount
    useEffect(() => {
        const session = getSession();
        if (session) {
            setUser(session.user);
            setSessionTimeLeft(getSessionTimeLeft());
        }
        setLoading(false);
    }, []);

    // Session countdown + auto-logout
    useEffect(() => {
        if (!user) return;

        const interval = setInterval(() => {
            const timeLeft = getSessionTimeLeft();
            setSessionTimeLeft(timeLeft);
            if (timeLeft <= 0) {
                clearSession();
                setUser(null);
                toast.error('Session expired. Please login again.', { duration: 4000 });
            } else if (timeLeft <= 60000 && timeLeft > 59000) {
                toast('⏳ Session expires in 1 minute!', {
                    icon: '⚠️',
                    style: { background: '#fef3c7', color: '#92400e' }
                });
            }
        }, 1000);

        return () => clearInterval(interval);
    }, [user]);

    const login = useCallback(async (email, password) => {
        const foundUser = findUser(email, password);
        if (!foundUser) {
            throw new Error('Invalid email or password. Please try again.');
        }
        const session = createSession(foundUser);
        setUser(session.user);
        setSessionTimeLeft(getSessionTimeLeft());
        toast.success(`Welcome back, ${foundUser.name}!`, { duration: 3000 });
        return session.user;
    }, []);

    const register = useCallback(async (name, email, password) => {
        if (emailExists(email)) {
            throw new Error('An account with this email already exists.');
        }
        saveUser({ name, email, password });
        toast.success('Account created! Please login.', { duration: 3000 });
    }, []);

    const logout = useCallback(() => {
        clearSession();
        setUser(null);
        setSessionTimeLeft(0);
        toast('Logged out successfully.');
    }, []);

    const updateProfile = useCallback((oldEmail, updates) => {
        updateUserInStorage(oldEmail, updates);
        setUser(prev => ({ ...prev, ...updates }));
        toast.success('Profile updated successfully.');
    }, []);

    const formatTimeLeft = () => {
        const totalSeconds = Math.floor(sessionTimeLeft / 1000);
        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile, sessionTimeLeft, formatTimeLeft }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
};

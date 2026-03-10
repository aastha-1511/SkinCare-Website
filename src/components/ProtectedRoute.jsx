import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
    const { user, loading } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--color-bg)' }}>
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 rounded-full animate-spin"
                        style={{ borderColor: 'var(--color-border)', borderTopColor: 'var(--color-primary)' }} />
                    <p style={{ color: 'var(--color-muted)' }} className="text-sm font-medium">Loading...</p>
                </div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    return children;
};

export default ProtectedRoute;

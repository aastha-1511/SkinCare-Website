import Sidebar from './Sidebar';

const DashboardLayout = ({ children }) => {
    return (
        <div className="min-h-screen" style={{ background: 'var(--color-bg)' }}>
            <Sidebar />
            {/* Main content */}
            <main className="md:ml-64 pt-14 md:pt-0 min-h-screen">
                <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto animate-fade-in">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;

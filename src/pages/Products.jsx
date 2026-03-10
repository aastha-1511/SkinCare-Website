import { useRef, useEffect, useCallback } from 'react';
import { Search, Filter, X, ShoppingCart, RefreshCw, ChevronDown } from 'lucide-react';
import DashboardLayout from '../components/Layout/DashboardLayout';
import { useProducts } from '../hooks/useProducts';
import { useCart } from '../context/CartContext';

// Loading Skeleton
const ProductSkeleton = () => (
    <div className="card p-4 animate-pulse">
        <div className="skeleton w-full h-48 rounded-xl mb-4" />
        <div className="skeleton h-4 w-3/4 mb-2" />
        <div className="skeleton h-3 w-1/2 mb-4" />
        <div className="skeleton h-9 w-full rounded-lg" />
    </div>
);

// Product Card
const ProductCard = ({ product }) => {
    const { addToCart, cart } = useCart();
    const inCart = cart.some(item => item.id === product.id);
    const priceInRupees = Math.round(product.price * 84);

    return (
        <div className="card p-4 flex flex-col group animate-fade-in">
            <div className="relative overflow-hidden rounded-xl mb-4"
                style={{ background: 'var(--color-primary-light)', height: '200px' }}>
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                />
                {product.discountPercentage > 10 && (
                    <span className="absolute top-2 left-2 text-xs font-bold px-2 py-1 rounded-lg text-white"
                        style={{ background: '#ec4899' }}>
                        -{Math.round(product.discountPercentage)}%
                    </span>
                )}
                <div className="absolute top-2 right-2 px-2 py-1 rounded-lg text-xs font-medium"
                    style={{ background: 'rgba(255,255,255,0.9)', color: '#6b7280' }}>
                    {product.rating?.toFixed(1)} / 5
                </div>
            </div>

            <div className="flex-1">
                <p className="text-xs font-medium mb-1 uppercase tracking-wide" style={{ color: 'var(--color-primary)' }}>
                    {product.category}
                </p>
                <h3 className="font-semibold text-sm mb-2 line-clamp-2 leading-snug" style={{ color: 'var(--color-text)' }}>
                    {product.title}
                </h3>
            </div>

            <div className="flex items-center justify-between mt-3">
                <span className="text-lg font-bold" style={{ color: 'var(--color-text)' }}>
                    Rs. {priceInRupees}
                </span>
                <button
                    onClick={() => addToCart(product)}
                    className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${inCart ? 'text-white' : 'btn-secondary'}`}
                    style={inCart ? { background: '#ec4899' } : {}}>
                    <ShoppingCart size={13} />
                    {inCart ? 'In Cart' : 'Add'}
                </button>
            </div>
        </div>
    );
};

const Products = () => {
    const {
        products, loading, loadingMore, error, hasMore,
        search, setSearch, category, setCategory, categories, loadMore,
    } = useProducts();

    const observerRef = useRef(null);
    const sentinelRef = useRef(null);

    useEffect(() => {
        if (observerRef.current) observerRef.current.disconnect();
        observerRef.current = new IntersectionObserver(
            (entries) => {
                if (entries[0].isIntersecting && hasMore && !loadingMore) {
                    loadMore();
                }
            },
            { threshold: 0.5 }
        );
        if (sentinelRef.current) observerRef.current.observe(sentinelRef.current);
        return () => observerRef.current?.disconnect();
    }, [hasMore, loadingMore, loadMore]);

    return (
        <DashboardLayout>
            <div className="mb-6">
                <h1 className="text-2xl font-bold mb-1" style={{ color: 'var(--color-text)' }}>Browse Products</h1>
                <p className="text-sm" style={{ color: 'var(--color-muted)' }}>
                    {products.length > 0 && !loading ? `Showing ${products.length} products` : 'Explore our collection'}
                </p>
            </div>

            {/* Filters */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <div className="relative flex-1">
                    <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--color-muted)' }} />
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="input-field"
                        style={{ paddingLeft: '2.5rem', paddingRight: search ? '2.5rem' : '1rem' }}
                    />
                    {search && (
                        <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                            <X size={15} style={{ color: 'var(--color-muted)' }} />
                        </button>
                    )}
                </div>

                <div className="relative sm:w-52">
                    <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--color-muted)' }} />
                    <select
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                        className="input-field appearance-none cursor-pointer"
                        style={{ paddingLeft: '2.25rem', paddingRight: '2rem' }}>
                        <option value="">All Categories</option>
                        {categories.map(cat => (
                            <option key={typeof cat === 'string' ? cat : cat.slug} value={typeof cat === 'string' ? cat : cat.slug}>
                                {typeof cat === 'string' ? cat : cat.name}
                            </option>
                        ))}
                    </select>
                    <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                        style={{ color: 'var(--color-muted)' }} />
                </div>
            </div>

            {/* Error */}
            {error && !loading && (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                    <h3 className="font-semibold text-lg mb-2" style={{ color: 'var(--color-text)' }}>Failed to load products</h3>
                    <p className="text-sm mb-4" style={{ color: 'var(--color-muted)' }}>{error}</p>
                    <button onClick={() => { setSearch(''); setCategory(''); }} className="btn-primary">
                        <RefreshCw size={16} /> Try Again
                    </button>
                </div>
            )}

            {/* Skeletons */}
            {loading && !error && (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                    {Array.from({ length: 12 }).map((_, i) => <ProductSkeleton key={i} />)}
                </div>
            )}

            {/* Grid */}
            {!loading && !error && (
                <>
                    {products.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-16 text-center">
                            <h3 className="font-semibold text-lg mb-2" style={{ color: 'var(--color-text)' }}>No products found</h3>
                            <p className="text-sm mb-4" style={{ color: 'var(--color-muted)' }}>Try a different search or category</p>
                            <button onClick={() => { setSearch(''); setCategory(''); }} className="btn-secondary">Clear filters</button>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {products.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    )}

                    <div ref={sentinelRef} className="h-4 mt-4" />

                    {loadingMore && (
                        <div className="flex justify-center py-6">
                            <div className="flex items-center gap-2" style={{ color: 'var(--color-muted)' }}>
                                <div className="w-5 h-5 border-2 rounded-full animate-spin"
                                    style={{ borderColor: 'var(--color-border)', borderTopColor: 'var(--color-primary)' }} />
                                <span className="text-sm">Loading more...</span>
                            </div>
                        </div>
                    )}

                    {!hasMore && products.length > 0 && (
                        <div className="text-center py-6 text-sm" style={{ color: 'var(--color-muted)' }}>
                            You have seen all products
                        </div>
                    )}
                </>
            )}
        </DashboardLayout>
    );
};

export default Products;

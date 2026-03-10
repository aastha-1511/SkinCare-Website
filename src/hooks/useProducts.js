import { useState, useEffect, useRef, useCallback } from 'react';
import axios from 'axios';

const BASE_URL = 'https://dummyjson.com/products';
const LIMIT = 12;

export const useProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [hasMore, setHasMore] = useState(true);
    const [skip, setSkip] = useState(0);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');
    const [categories, setCategories] = useState([]);
    const [loadingMore, setLoadingMore] = useState(false);
    const searchTimeout = useRef(null);

    // Fetch categories
    useEffect(() => {
        axios.get('https://dummyjson.com/products/categories')
            .then(res => setCategories(res.data))
            .catch(() => { });
    }, []);

    const fetchProducts = useCallback(async (currentSkip, searchTerm, cat, reset = false) => {
        if (currentSkip === 0) setLoading(true);
        else setLoadingMore(true);
        setError(null);

        try {
            let url;
            if (searchTerm.trim()) {
                url = `${BASE_URL}/search?q=${encodeURIComponent(searchTerm)}&limit=${LIMIT}&skip=${currentSkip}`;
            } else if (cat) {
                url = `${BASE_URL}/category/${encodeURIComponent(cat)}?limit=${LIMIT}&skip=${currentSkip}`;
            } else {
                url = `${BASE_URL}?limit=${LIMIT}&skip=${currentSkip}`;
            }

            const res = await axios.get(url);
            const newProducts = res.data.products || [];
            const total = res.data.total || 0;

            setProducts(prev => reset || currentSkip === 0 ? newProducts : [...prev, ...newProducts]);
            setHasMore(currentSkip + LIMIT < total);
        } catch (err) {
            setError('Failed to load products. Please try again.');
        } finally {
            setLoading(false);
            setLoadingMore(false);
        }
    }, []);

    // Reset and fetch when search or category changes
    useEffect(() => {
        setSkip(0);
        setProducts([]);
        clearTimeout(searchTimeout.current);
        searchTimeout.current = setTimeout(() => {
            fetchProducts(0, search, category, true);
        }, search ? 400 : 0);

        return () => clearTimeout(searchTimeout.current);
    }, [search, category, fetchProducts]);

    const loadMore = useCallback(() => {
        if (loadingMore || !hasMore) return;
        const newSkip = skip + LIMIT;
        setSkip(newSkip);
        fetchProducts(newSkip, search, category);
    }, [skip, loadingMore, hasMore, search, category, fetchProducts]);

    return {
        products, loading, loadingMore, error, hasMore,
        search, setSearch, category, setCategory, categories, loadMore,
    };
};

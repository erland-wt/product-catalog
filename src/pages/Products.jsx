import { useState, useEffect, useMemo, useCallback } from 'react';
import SearchBar from '../components/SearchBar';
import useProducts from '../hooks/useProducts';
import ProductList from '../components/ProductList';
import CategoryFilter from '../components/CategoryFilter';
import Pagination from '../components/Pagination';

const ITEMS_PER_PAGE = 10;

function Products() {
    const { products, loading, error } = useProducts();
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        setCurrentPage(1);
    }, [search, category]);

    const categories = useMemo(() => {
        return [...new Set(products.map((p) => p.category))];
    }, [products]);

    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            const matchSearch = product.title.toLowerCase().includes(search.toLowerCase());

            const matchCategory = category ? product.category === category : true;

            return matchSearch && matchCategory;
        });
    }, [products, search, category]);

    const handlePageChange = useCallback((page) => {
        setCurrentPage(page);
    }, []);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginatedProducts = filteredProducts.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    return (
        <div className="products-page-container">
            <h1>Product Catalog</h1>

            {loading && <p>Loading products...</p>}
            {error && <p>Error loading products: {error}</p>}

            <SearchBar value={search} onChange={setSearch} />

            <CategoryFilter
                value={category}
                onChange={setCategory}
                categories={categories}
            />

            <ProductList products={paginatedProducts} />

            {!loading && !error && filteredProducts.length === 0 && (
                <p>No products found.</p>
            )}
            
            <Pagination
                totalItems={filteredProducts.length}
                itemsPerPage={ITEMS_PER_PAGE}
                currentPage={currentPage}
                onPageChange={handlePageChange}
            />

        </div>
    );
}

export default Products;
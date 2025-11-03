// src/pages/HomePage.tsx
import React, { useState, useMemo } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductCard from '../components/ProductCard';
import SearchBar from '../components/SearchBar';
import Filter from '../components/Filter';
import Pagination from '../components/Pagination';

const PRODUCTS_PER_PAGE = 6; // Yêu cầu 6 sản phẩm mỗi trang

const HomePage: React.FC = () => {
  const { products, deleteProduct } = useProducts();
  
  // States cho local UI
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [priceRange, setPriceRange] = useState<{ min: number; max: number }>({ min: 0, max: Infinity });
  const [currentPage, setCurrentPage] = useState(1);

  // 1. Áp dụng Lọc và Tìm kiếm (useMemo để tối ưu)
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Lọc theo Danh mục
      const matchesCategory = categoryFilter === '' || product.danhMuc === categoryFilter;
      // Lọc theo Khoảng giá
      const matchesPrice = product.gia >= priceRange.min && product.gia <= priceRange.max;
      // Tìm kiếm theo tên (real-time search)
      const matchesSearch = product.ten.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesCategory && matchesPrice && matchesSearch;
    });
  }, [products, searchTerm, categoryFilter, priceRange]);

  // 2. Tính toán Phân Trang
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const currentProducts = filteredProducts.slice(startIndex, startIndex + PRODUCTS_PER_PAGE);

  // 3. Hàm xử lý (Reset trang về 1 khi lọc)
  const handlePageChange = (page: number) => setCurrentPage(page);
  const handleCategoryChange = (cat: string) => {
    setCategoryFilter(cat);
    setCurrentPage(1);
  };
  const handlePriceChange = (range: { min: number; max: number }) => {
    setPriceRange(range);
    setCurrentPage(1);
  };
  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
    setCurrentPage(1);
  };

  return (
    <div>
      <h1>Trang Chủ - Quản Lý Sản Phẩm</h1>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
        <SearchBar searchTerm={searchTerm} onSearchChange={handleSearchChange} />
        <Filter
          onCategoryChange={handleCategoryChange}
          onPriceChange={handlePriceChange}
        />
      </div>

      <p style={{ marginBottom: '15px', fontWeight: 'bold' }}>
        Hiển thị {currentProducts.length} trên tổng số {filteredProducts.length} sản phẩm. (Trang {currentPage} / {totalPages})
      </p>

      {/* Danh sách Sản phẩm */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
        {currentProducts.length > 0 ? (
            currentProducts.map(product => (
                <ProductCard key={product.id} product={product} onDelete={deleteProduct} />
            ))
        ) : (
            <p style={{ gridColumn: 'span 3', textAlign: 'center', color: 'gray' }}>Không tìm thấy sản phẩm nào.</p>
        )}
      </div>

      {/* Phân Trang */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default HomePage;
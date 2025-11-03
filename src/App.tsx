// src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ProductProvider } from './context/ProductContext';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import AddProductPage from './pages/AddProductPage';
import EditProductPage from './pages/EditProductPage';
import Layout from './components/Layout';

const App: React.FC = () => {
  return (
    // 1. Router bọc tất cả (ĐÃ SỬA: Khắc phục lỗi Invalid Hook Call)
    <Router>
      {/* 2. Provider bọc tất cả các component cần state */}
      <ProductProvider>
        {/* 3. Layout bọc các Routes */}
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/add" element={<AddProductPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/edit/:id" element={<EditProductPage />} />
            {/* Thêm Route 404 nếu cần */}
            <Route path="*" element={<h2>404: Trang không tồn tại</h2>} />
          </Routes>
        </Layout>
      </ProductProvider>
    </Router>
  );
};

export default App;
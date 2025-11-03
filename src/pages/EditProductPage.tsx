// src/pages/EditProductPage.tsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { useProducts } from '../context/ProductContext';
import type { Product } from '../context/types';

const EditProductPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getProductById, updateProduct } = useProducts();
  
  const productId = Number(id);
  const initialProductData = getProductById(productId);

  if (!initialProductData) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>Sản phẩm không tồn tại để chỉnh sửa!</h1>
        <button onClick={() => navigate('/')}>Quay về Trang chủ</button>
      </div>
    );
  }

  const handleSubmit = (productData: Product) => {
    updateProduct(productData);
    navigate(`/products/${productId}`); // Quay về trang chi tiết sau khi cập nhật
  };

  return (
    <div>
      <ProductForm 
        initialData={initialProductData} 
        onSubmit={handleSubmit} 
        isEditMode={true} 
      />
    </div>
  );
};

export default EditProductPage;
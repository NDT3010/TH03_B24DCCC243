// src/pages/AddProductPage.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import ProductForm from '../components/ProductForm';
import { useProducts } from '../context/ProductContext';
import type { Product } from '../context/types';

const AddProductPage: React.FC = () => {
  const { addProduct } = useProducts();
  const navigate = useNavigate();

  const handleSubmit = (productData: Product) => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { id: _, ...newProductData } = productData;
    addProduct(newProductData);
    navigate('/'); // Quay về trang chủ sau khi thêm
  };

  return (
    <div>
      <ProductForm 
        onSubmit={handleSubmit} 
        isEditMode={false} 
      />
    </div>
  );
};

export default AddProductPage;
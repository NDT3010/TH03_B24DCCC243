// src/components/ProductCard.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../context/types';

interface ProductCardProps {
  product: Product;
  onDelete: (id: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onDelete }) => {
  const cardStyle: React.CSSProperties = { border: '1px solid #ddd', padding: '15px', borderRadius: '8px', boxShadow: '2px 2px 5px rgba(0,0,0,0.1)' };
  const buttonContainerStyle: React.CSSProperties = { marginTop: '15px', display: 'flex', gap: '10px' };

  return (
    <div style={cardStyle}>
      <h3 style={{ margin: '0 0 10px 0', minHeight: '40px' }}>{product.ten}</h3>
      <p><b>ID:</b> {product.id}</p>
      <p><b>Danh mục:</b> {product.danhMuc}</p>
      <p><b>Giá:</b> {product.gia.toLocaleString('vi-VN')} VNĐ</p>
      <p><b>Số lượng:</b> {product.soLuong}</p>
      
      <div style={buttonContainerStyle}>
        <Link to={`/products/${product.id}`} style={{ padding: '5px 10px', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
          Chi Tiết
        </Link>
        <Link to={`/edit/${product.id}`} style={{ padding: '5px 10px', backgroundColor: 'orange', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
          Sửa
        </Link>
        <button onClick={() => onDelete(product.id)} style={{ padding: '5px 10px', backgroundColor: 'red', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Xóa
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
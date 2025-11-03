// src/pages/ProductDetailPage.tsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProducts } from '../context/ProductContext';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getProductById, deleteProduct } = useProducts();
  
  // Chuyển đổi ID sang số
  const productId = Number(id);
  const product = getProductById(productId);

  if (!product) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <h1>Không tìm thấy sản phẩm (ID: {id})</h1>
        <button onClick={() => navigate('/')}>Quay về Trang chủ</button>
      </div>
    );
  }

  const handleDelete = () => {
      deleteProduct(productId);
      navigate('/'); // Quay về trang chủ sau khi xóa
  }

  const detailStyle: React.CSSProperties = { maxWidth: '600px', margin: '20px auto', border: '1px solid #ccc', padding: '20px', borderRadius: '8px' };

  return (
    <div style={detailStyle}>
      <h1>Chi Tiết Sản Phẩm: {product.ten}</h1>
      <p><b>ID:</b> {product.id}</p>
      <p><b>Danh mục:</b> {product.danhMuc}</p>
      <p><b>Giá:</b> {product.gia.toLocaleString('vi-VN')} VNĐ</p>
      <p><b>Số lượng:</b> {product.soLuong}</p>
      <h3>Mô Tả:</h3>
      <p>{product.moTa || 'Không có mô tả.'}</p>

      <div style={{ marginTop: '20px', display: 'flex', gap: '10px' }}>
        <button onClick={() => navigate(`/edit/${product.id}`)} style={{ padding: '10px', backgroundColor: 'orange', color: 'white', border: 'none', cursor: 'pointer' }}>
          Chỉnh Sửa
        </button>
        <button onClick={handleDelete} style={{ padding: '10px', backgroundColor: 'red', color: 'white', border: 'none', cursor: 'pointer' }}>
          Xóa Sản Phẩm
        </button>
        <button onClick={() => navigate('/')} style={{ padding: '10px', backgroundColor: 'gray', color: 'white', border: 'none', cursor: 'pointer' }}>
          Quay lại
        </button>
      </div>
    </div>
  );
};

export default ProductDetailPage;
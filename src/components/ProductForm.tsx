// src/components/ProductForm.tsx
import React, { useState, useEffect } from 'react';
import type { Product, Category } from '../context/types';
import { validateProductForm} from '../utils/validation';
import type { ProductErrors } from '../utils/validation';
interface ProductFormProps {
  initialData?: Product; // Dữ liệu nếu là form Edit
  onSubmit: (productData: Product) => void;
  isEditMode: boolean;
}

const categories: Category[] = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

// Kiểu dữ liệu cho state của form
type FormState = Omit<Product, 'id'> | Omit<Product, 'id' | 'danhMuc'> & { danhMuc: Category | '' };

const ProductForm: React.FC<ProductFormProps> = ({ initialData, onSubmit, isEditMode }) => {
  
  const [product, setProduct] = useState<FormState>(
    initialData || { ten: '', danhMuc: '', gia: 0, soLuong: 0, moTa: '' }
  );
  const [errors, setErrors] = useState<ProductErrors>({});

  useEffect(() => {
    if (initialData) {
      setProduct(initialData);
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setProduct(prev => ({
      ...prev,
      [name]: type === 'number' ? Number(value) : value,
    }));
    setErrors(prev => ({ ...prev, [name]: undefined })); // Xóa lỗi khi nhập
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Dữ liệu để validate
    const validationData = {
        ten: product.ten,
        danhMuc: product.danhMuc as Category, // Ép kiểu cho validation
        gia: product.gia,
        soLuong: product.soLuong
    };

    const validationErrors = validateProductForm(validationData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Gửi dữ liệu đi (đảm bảo có ID nếu là Edit)
    const productToSend: Product = {
      ...(product as Product), // Ép kiểu về Product
      id: isEditMode ? (initialData as Product).id : 0, // ID sẽ được Reducer tạo nếu là Add
      moTa: product.moTa || '',
    };
    
    onSubmit(productToSend);
  };

  // Giao diện (CSS Inline để đơn giản hóa)
  const formStyle: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: '15px', maxWidth: '400px', margin: '20px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' };
  const inputStyle: React.CSSProperties = { width: '100%', padding: '8px', boxSizing: 'border-box' };
  const errorStyle: React.CSSProperties = { color: 'red', fontSize: '12px', margin: '0' };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h2>{isEditMode ? 'Chỉnh Sửa Sản Phẩm' : 'Thêm Sản Phẩm Mới'}</h2>
      
      <div>
        <label>Tên Sản Phẩm:</label>
        <input type="text" name="ten" value={product.ten} onChange={handleChange} style={inputStyle} />
        {errors.ten && <p style={errorStyle}>{errors.ten}</p>}
      </div>

      <div>
        <label>Danh Mục:</label>
        <select name="danhMuc" value={product.danhMuc} onChange={handleChange} style={inputStyle}>
          <option value="">-- Chọn danh mục --</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        {errors.danhMuc && <p style={errorStyle}>{errors.danhMuc}</p>}
      </div>

      <div>
        <label>Giá:</label>
        <input type="number" name="gia" value={product.gia} onChange={handleChange} min="0" style={inputStyle} />
        {errors.gia && <p style={errorStyle}>{errors.gia}</p>}
      </div>

      <div>
        <label>Số Lượng:</label>
        <input type="number" name="soLuong" value={product.soLuong} onChange={handleChange} min="0" style={inputStyle} />
        {errors.soLuong && <p style={errorStyle}>{errors.soLuong}</p>}
      </div>

      <div>
        <label>Mô Tả:</label>
        <textarea name="moTa" value={product.moTa} onChange={handleChange} rows={3} style={inputStyle} />
      </div>

      <button type="submit" style={{ padding: '10px', backgroundColor: isEditMode ? 'orange' : 'green', color: 'white', border: 'none', cursor: 'pointer' }}>
        {isEditMode ? 'Cập Nhật' : 'Thêm Sản Phẩm'}
      </button>
    </form>
  );
};

export default ProductForm;
// src/utils/validation.ts
import type { Category } from '../context/types';

export interface ProductErrors {
  ten?: string;
  gia?: string;
  soLuong?: string;
  danhMuc?: string;
}

// Kiểu dữ liệu của form (không cần id, mô tả có thể rỗng)
type FormProduct = {
  ten: string;
  danhMuc: Category | '';
  gia: number;
  soLuong: number;
};

export const validateProductForm = (product: FormProduct): ProductErrors => {
  const errors: ProductErrors = {};

  if (!product.ten || product.ten.trim().length < 3) {
    errors.ten = 'Tên sản phẩm phải có tối thiểu 3 ký tự.';
  }

  if (isNaN(product.gia) || product.gia <= 0) {
    errors.gia = 'Giá phải là số dương.';
  }

  if (isNaN(product.soLuong) || !Number.isInteger(product.soLuong) || product.soLuong <= 0) {
    errors.soLuong = 'Số lượng phải là số nguyên dương.';
  }

  if (!product.danhMuc) {
    errors.danhMuc = 'Vui lòng chọn danh mục.';
  }

  return errors;
};
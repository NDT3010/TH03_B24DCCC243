// src/context/types.ts
export type Category = 'Điện tử' | 'Quần áo' | 'Đồ ăn' | 'Sách' | 'Khác';

// Kiểu dữ liệu cho 1 sản phẩm
export interface Product {
  id: number;
  ten: string;
  danhMuc: Category;
  gia: number;
  soLuong: number;
  moTa: string;
}

// Kiểu dữ liệu cho State chung của Context
export interface ProductsState {
  products: Product[];
}

// Kiểu dữ liệu cho các Actions của Reducer
export type ProductAction =
  | { type: 'ADD_PRODUCT'; payload: Omit<Product, 'id'> }
  | { type: 'UPDATE_PRODUCT'; payload: Product }
  | { type: 'DELETE_PRODUCT'; payload: number }; // payload là id
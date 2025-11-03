// src/context/productReducer.ts
import type { ProductsState, ProductAction, Product } from './types';

export const productReducer = (state: ProductsState, action: ProductAction): ProductsState => {
  switch (action.type) {
    case 'ADD_PRODUCT': {
      // Tự động tạo ID (lấy ID lớn nhất hiện tại + 1)
      const newId = state.products.length > 0 ? Math.max(...state.products.map(p => p.id)) + 1 : 1;
      const newProduct: Product = { ...action.payload, id: newId };
      return {
        ...state,
        products: [...state.products, newProduct],
      };
    } 
    case 'UPDATE_PRODUCT':
      return {
        ...state,
        products: state.products.map(p =>
          p.id === action.payload.id ? action.payload : p
        ),
      };
      
    case 'DELETE_PRODUCT':
      // payload (id) đã được kiểm tra là number trong ProductAction
      return {
        ...state,
        products: state.products.filter(p => p.id !== action.payload),
      };
      
    default:
      return state;
  }
};
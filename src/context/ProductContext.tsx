// src/context/ProductContext.tsx
import React, { createContext, useReducer, useContext} from 'react';
import type { ReactNode } from 'react';
import type { ProductsState, ProductAction, Product } from './types';
import { productReducer } from './productReducer';
import { initialProducts } from '../data';

// 1. Định nghĩa kiểu cho Context Value
interface ProductContextType extends ProductsState {
  dispatch: React.Dispatch<ProductAction>;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
  getProductById: (id: number) => Product | undefined;
}

// 2. Tạo Context
const ProductContext = createContext<ProductContextType | undefined>(undefined);

// 3. Tạo State ban đầu
const initialState: ProductsState = {
  products: initialProducts,
};

// 4. Tạo Provider Component
interface ProductProviderProps {
  children: ReactNode;
}

export const ProductProvider: React.FC<ProductProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  // Các hàm hỗ trợ (helper functions)
  const addProduct = (product: Omit<Product, 'id'>) => {
    dispatch({ type: 'ADD_PRODUCT', payload: product });
  };

  const updateProduct = (product: Product) => {
    dispatch({ type: 'UPDATE_PRODUCT', payload: product });
  };

  const deleteProduct = (id: number) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) {
      dispatch({ type: 'DELETE_PRODUCT', payload: id });
    }
  };

  const getProductById = (id: number): Product | undefined => {
    return state.products.find(p => p.id === id);
  };

  // 5. Tạo giá trị Context (ĐÃ SỬA: Thêm 'dispatch')
  const contextValue: ProductContextType = {
    ...state,
    dispatch, // Thêm dispatch vào đây
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById,
  };

  return (
    <ProductContext.Provider value={contextValue}>
      {children}
    </ProductContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts phải được sử dụng bên trong một ProductProvider');
  }
  return context;
};
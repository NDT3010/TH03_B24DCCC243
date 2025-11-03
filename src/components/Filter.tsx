// src/components/Filter.tsx
import React, { useState } from 'react';
import type { Category } from '../context/types';

const categories: (Category | '')[] = ['', 'Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

interface FilterProps {
  onCategoryChange: (cat: string) => void;
  onPriceChange: (range: { min: number; max: number }) => void;
}

const Filter: React.FC<FilterProps> = ({ onCategoryChange, onPriceChange }) => {
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const applyPriceFilter = () => {
    const min = minPrice === '' ? 0 : Number(minPrice);
    const max = maxPrice === '' ? Infinity : Number(maxPrice);
    onPriceChange({ min, max });
  };

  return (
    <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
      {/* Lọc theo Danh mục */}
      <select onChange={(e) => onCategoryChange(e.target.value)} style={{ padding: '8px' }}>
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat === '' ? 'Tất cả Danh mục' : cat}</option>
        ))}
      </select>

      {/* Lọc theo Giá */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
        <span>Giá từ:</span>
        <input
          type="number"
          placeholder="Min"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
          style={{ width: '80px', padding: '8px' }}
        />
        <span>đến:</span>
        <input
          type="number"
          placeholder="Max"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          style={{ width: '80px', padding: '8px' }}
        />
        <button onClick={applyPriceFilter} style={{ padding: '8px', backgroundColor: '#007bff', color: 'white', border: 'none', cursor: 'pointer' }}>
          Lọc Giá
        </button>
      </div>
    </div>
  );
};

export default Filter;
// src/components/SearchBar.tsx
import React from 'react';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ searchTerm, onSearchChange }) => {
  return (
    <input
      type="text"
      placeholder="🔍 Tìm kiếm theo tên sản phẩm..."
      value={searchTerm}
      onChange={(e) => onSearchChange(e.target.value)}
      style={{ padding: '10px', width: '300px', border: '1px solid #ccc', borderRadius: '4px' }}
    />
  );
};

export default SearchBar;
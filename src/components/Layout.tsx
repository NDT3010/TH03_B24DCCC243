// src/components/Layout.tsx
import React from 'react';
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface LayoutProps {
  children: ReactNode;
}

// (ĐÃ SỬA: Xóa useNavigate không dùng đến)
const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <header style={{ borderBottom: '1px solid #ccc', paddingBottom: '10px', marginBottom: '20px' }}>
        <nav style={{ display: 'flex', gap: '20px' }}>
          <Link to="/" style={{ textDecoration: 'none', fontWeight: 'bold' }}>🏠 Trang Chủ</Link>
          <Link to="/add" style={{ textDecoration: 'none', fontWeight: 'bold' }}>➕ Thêm Sản Phẩm</Link>
        </nav>
      </header>
      <main>{children}</main>
    </div>
  );
};

export default Layout;
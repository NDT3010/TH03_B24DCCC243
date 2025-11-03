// src/index.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
// Bạn có thể import CSS tại đây (ví dụ: src/index.css)

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <React.StrictMode>
      <App />
  </React.StrictMode>
);
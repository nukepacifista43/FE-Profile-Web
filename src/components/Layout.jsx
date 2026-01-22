// src/components/Layout.jsx
import React from 'react';
import Navbar from './ui/Navbar/Navbar';
import Footer from './ui/Footer/Footer';

const Layout = ({ children }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
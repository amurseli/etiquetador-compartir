
// src/components/Layout.js
import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { navRoutes } from '../routes';

const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen pt-16">
      <Navbar routes={navRoutes} onePageNavigation={true} />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
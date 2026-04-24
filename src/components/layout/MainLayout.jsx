import React from 'react';
import { motion } from 'framer-motion';
import Footer from '../common/Footer';

const MainLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-base-100">
      {/* Optional: Add a simple public Navbar here if needed */}
      
      <motion.main 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        transition={{ duration: 0.5 }}
        className="flex-grow flex flex-col"
      >
        {children}
      </motion.main>

      <Footer />
    </div>
  );
};

export default MainLayout;
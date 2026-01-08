import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Collection from './components/Collection';
import Fragments from './components/Fragments';
import WhyAmary from './components/WhyAmary';
import Heritage from './components/Heritage';
import Essence from './components/Essence';
import Reviews from './components/Reviews';
import Connect from './components/Connect';
import Footer from './components/Footer';
import ProductDetail from './components/ProductDetail';
import { Product } from './types';

const App: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="min-h-screen bg-brand-light font-sans text-brand-dark overflow-x-hidden selection:bg-brand-gold selection:text-white">
      <Header />
      <main>
        <Hero />
        <Fragments />
        <Collection onSelectProduct={setSelectedProduct} />
        <WhyAmary />
        <Heritage />
        <Essence />
        <Reviews />
        <Connect />
      </main>
      <Footer />

      {/* Product Detail Overlay */}
      {selectedProduct && (
        <ProductDetail 
          product={selectedProduct} 
          onClose={() => setSelectedProduct(null)} 
        />
      )}
    </div>
  );
};

export default App;
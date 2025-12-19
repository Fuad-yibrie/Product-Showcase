import React from 'react';
import './App.css';
import ProductList from './ProductList.jsx';
import products from './products.jsx';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Product Showcase</h1>
        <p>Displaying products with conditional rendering</p>
      </header>
      <main>
        <ProductList products={products} />
      </main>
      <footer className="App-footer">
        <p>React Homework Assignment - Conditional Product Cards</p>
      </footer>
    </div>
  );
}

export default App;

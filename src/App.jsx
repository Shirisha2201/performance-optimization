import { useState, useMemo, useCallback } from "react";
import ProductList from "./ProductList";
import "./App.css";

function App() {
  // Large product list
  const products = useMemo(() => {
    return Array.from({ length: 1000 }, (_, i) => ({
      id: i + 1,
      name: `Product ${i + 1}`,
      price: Math.floor(Math.random() * 100),
    }));
  }, []);

  const [count, setCount] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // ✅ Optimized total price calculation
  const totalPrice = useMemo(() => {
    console.log("Calculating total price...");
    return products.reduce((sum, product) => sum + product.price, 0);
  }, [products]);

  // ✅ Memoized handler (stable reference)
  const handleProductSelect = useCallback((product) => {
    setSelectedProduct(product);
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>React Performance Optimization</h1>

      <h2>Total Price: ₹{totalPrice}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment Counter: {count}
      </button>

      {selectedProduct && (
        <p style={{ marginTop: "10px", color: "green" }}>
          Selected Product: {selectedProduct.name} (₹{selectedProduct.price})
        </p>
      )}

      <hr />

      <ProductList
        products={products}
        onProductSelect={handleProductSelect}
      />
    </div>
  );
}

export default App;

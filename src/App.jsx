import { useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);

  const addProduct = (product) => {
    setProducts([...products, product]);
  };

  const deleteProduct = (index) => {
    setProducts(products.filter((_, i) => i !== index));
  };

  return (
    <div className="container">
      <h1>Manajemen Data Produk</h1>
      <ProductForm addProduct={addProduct} />
      <ProductTable products={products} deleteProduct={deleteProduct} />
    </div>
  );
}

export default App;

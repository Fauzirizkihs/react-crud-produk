import { useState } from "react";

function ProductForm({ addProduct }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !price || !category) {
      alert("Semua field wajib diisi!");
      return;
    }

    addProduct({ name, price, category });

    setName("");
    setPrice("");
    setCategory("");
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <h2>Tambah Produk</h2>
      <input
        type="text"
        placeholder="Nama Produk"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Harga"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <input
        type="text"
        placeholder="Kategori"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <button type="submit">Simpan</button>
    </form>
  );
}

export default ProductForm;

function ProductTable({ products, deleteProduct }) {
  return (
    <div className="table-container">
      <h2>Daftar Produk</h2>
      {products.length === 0 ? (
        <p>Tidak ada produk.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Produk</th>
              <th>Harga</th>
              <th>Kategori</th>
              <th>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p, index) => (
              <tr key={index}>
                <td>{index + 1}</td>
                <td>{p.name}</td>
                <td>Rp {parseInt(p.price).toLocaleString("id-ID")}</td>
                <td>{p.category}</td>
                <td>
                  <button onClick={() => deleteProduct(index)}>Hapus</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ProductTable;

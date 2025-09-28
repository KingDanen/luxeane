import { useState } from "react";

const initialProducts = [
  { id: 1, name: "SWY Intensely", price: "Rp 2.200.000", image: "/images/swyinsten.png", description: "Emporio Armani Stronger With You Intensely (100ml)" },
  { id: 2, name: "JPG Elixir", price: "Rp 2.500.000", image: "/images/elixir.png", description: "Jean Paul Gaultier Le Male Elixir (125ml)" },
  { id: 3, name: "Paco Rabanne 1 Million", price: "Rp 1.400.000", image: "/images/pacorobane.png", description: "Aroma manis-spicy yang maskulin, dengan sentuhan mawar dan kulit." },
  { id: 4, name: "Dior Sauvage", price: "Rp 2.400.000", image: "/images/sauvage.png", description: "Aroma segar dan pedas dari bergamot, diperkaya dengan ambroxan." },
  // ... bisa dilanjutkan sesuai data lengkap
];

export default function AdminProducts() {
  const [products, setProducts] = useState(initialProducts);
  const [newProduct, setNewProduct] = useState({ name: "", price: "", image: "", description: "" });
  const [editId, setEditId] = useState(null); // id produk yg sedang diedit
  const [editData, setEditData] = useState({ name: "", price: "", description: "" });

  // Tambah produk baru
  const handleAdd = () => {
    if (!newProduct.name || !newProduct.price) return;
    const id = products.length ? products[products.length - 1].id + 1 : 1;
    setProducts([...products, { ...newProduct, id }]);
    setNewProduct({ name: "", price: "", image: "", description: "" });
  };

  // Hapus produk
  const handleDelete = (id) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // Mulai edit
  const handleEdit = (product) => {
    setEditId(product.id);
    setEditData({ name: product.name, price: product.price, description: product.description });
  };

  // Simpan edit
  const handleSave = (id) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...editData } : p));
    setEditId(null);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Admin Products</h2>

      {/* Form Tambah Produk */}
      <div className="flex flex-col md:flex-row gap-2 mb-4">
        <input type="text" placeholder="Nama produk" value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} className="border rounded p-2 flex-1"/>
        <input type="text" placeholder="Harga" value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} className="border rounded p-2 flex-1"/>
        <input type="text" placeholder="URL Gambar" value={newProduct.image} onChange={(e) => setNewProduct({...newProduct, image: e.target.value})} className="border rounded p-2 flex-1"/>
        <input type="text" placeholder="Deskripsi" value={newProduct.description} onChange={(e) => setNewProduct({...newProduct, description: e.target.value})} className="border rounded p-2 flex-1"/>
        <button onClick={handleAdd} className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">Tambah</button>
      </div>

      {/* Tabel Produk */}
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">ID</th>
            <th className="border p-2">Nama</th>
            <th className="border p-2">Harga</th>
            <th className="border p-2">Deskripsi</th>
            <th className="border p-2">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}>
              <td className="border p-2">{p.id}</td>
              <td className="border p-2">
                {editId === p.id ? (
                  <input type="text" value={editData.name} onChange={(e) => setEditData({...editData, name: e.target.value})} className="border rounded p-1 w-full"/>
                ) : p.name}
              </td>
              <td className="border p-2">
                {editId === p.id ? (
                  <input type="text" value={editData.price} onChange={(e) => setEditData({...editData, price: e.target.value})} className="border rounded p-1 w-full"/>
                ) : p.price}
              </td>
              <td className="border p-2">
                {editId === p.id ? (
                  <input type="text" value={editData.description} onChange={(e) => setEditData({...editData, description: e.target.value})} className="border rounded p-1 w-full"/>
                ) : p.description}
              </td>
              <td className="border p-2 flex gap-2">
                {editId === p.id ? (
                  <button onClick={() => handleSave(p.id)} className="bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700">Save</button>
                ) : (
                  <button onClick={() => handleEdit(p)} className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600">Edit</button>
                )}
                <button onClick={() => handleDelete(p.id)} className="bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700">Hapus</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

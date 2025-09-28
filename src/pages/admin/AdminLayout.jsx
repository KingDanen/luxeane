import { Outlet, Link, Navigate } from "react-router-dom";

export default function AdminLayout() {
  // sementara hardcode admin
  const isAdmin = true;

  if (!isAdmin) {
    return <Navigate to="/" />; // redirect kalau bukan admin
  }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white p-6">
        <h1 className="text-2xl font-bold mb-6">Admin Panel</h1>
        <nav className="flex flex-col gap-3">
          <Link className="hover:text-green-400" to="/admin">Dashboard</Link>
          <Link className="hover:text-green-400" to="/admin/products">Products</Link>
          <Link className="hover:text-green-400" to="/admin/orders">Orders</Link>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
}

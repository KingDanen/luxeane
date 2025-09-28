import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Navbar */}
      <Navbar />

      {/* Main content */}
      <main className="flex-1 max-w-7xl mx-auto p-6">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-green-950 text-gray-400 py-4 text-center">
  © 2025 Luxeane Parfume. Le luxe qui reste.
</footer>
    </div>
  );
}

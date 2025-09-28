import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cart } = useCart();
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="bg-black shadow-md px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-xl font-bold text-green-500">
        LUXEANE
      </Link>
      <div className="flex items-center gap-6">
        <Link to="/" className="text-white"> 🏠︎ </Link>
        <Link to="/cart" className="relative hover:text-green-600">
          🛒
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
              {totalItems > 10 ? "10+" : totalItems}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}

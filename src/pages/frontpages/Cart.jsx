import { useState } from "react";
import { useCart } from "../../context/CartContext";

export default function Cart() {
  const { cart, updateQuantity, removeFromCart } = useCart();
  const [selectedItems, setSelectedItems] = useState([]);

  const toggleSelect = (id) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter((itemId) => itemId !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  const totalSelected = cart
    .filter((item) => selectedItems.includes(item.id))
    .reduce((acc, item) => acc + item.total, 0);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-green-800">Your Cart</h1>
      {cart.length === 0 ? (
        <p className="text-gray-600">Cart is empty.</p>
      ) : (
        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center border p-4 rounded-lg shadow-sm"
            >
              <input
                type="checkbox"
                checked={selectedItems.includes(item.id)}
                onChange={() => toggleSelect(item.id)}
                className="mr-4"
              />
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded"
              />
              <div className="ml-4 flex-1">
                <h2 className="font-bold">{item.name}</h2>
                <p className="text-green-600">{item.price}</p>
                <div className="flex items-center mt-2">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, Math.max(1, item.quantity - 1))
                    }
                    className="px-2 py-1 bg-gray-200"
                  >
                    -
                  </button>
                  <span className="px-4">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="px-2 py-1 bg-gray-200"
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="ml-4 text-right">
                <p className="font-bold">Rp {item.total.toLocaleString("id-ID")}</p>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 text-sm mt-2"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Total & Checkout */}
      {selectedItems.length > 0 && (
        <div className="mt-6 border-t pt-4">
          <p className="text-lg font-bold">
            Total Selected: Rp {totalSelected.toLocaleString("id-ID")}
          </p>
          <button className="mt-3 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700">
            Checkout
          </button>
        </div>
      )}
    </div>
  );
}

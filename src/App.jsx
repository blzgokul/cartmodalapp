import React, { useEffect, useState } from "react";
import axios from "axios";

// ✅ Navbar Component
function Navbar({ cartCount, openModal }) {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold tracking-wide">🛒 Cart App</h1>
      <button
        onClick={openModal}
        className="bg-white text-blue-600 font-semibold px-4 py-2 rounded hover:bg-gray-200 transition"
      >
        Cart ({cartCount})
      </button>
    </nav>
  );
}

// ✅ Product Card Component
function ProductCard({ product, addToCart }) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition">
      <img
        src={product.image}
        alt={product.title}
        className="w-full h-48 object-contain mb-4"
      />
      <h2 className="font-semibold text-gray-800 mb-2 truncate">
        {product.title}
      </h2>
      <p className="text-gray-600 mb-3">${product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="bg-blue-600 text-white w-full py-2 rounded hover:bg-blue-700 active:scale-95 transition-transform duration-150"
      >
        Add to Cart
      </button>
    </div>
  );
}

// ✅ Cart Modal Component
function CartModal({ cart, closeModal, removeFromCart }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div className="bg-white w-11/12 max-w-lg rounded-lg p-6 shadow-lg relative animate-fadeIn">
        <button
          onClick={closeModal}
          className="absolute top-3 right-3 text-gray-600 hover:text-black text-2xl"
        >
          ✕
        </button>
        <h2 className="text-2xl font-bold mb-4 text-center text-gray-800">
          Your Cart
        </h2>

        {cart.length === 0 ? (
          <p className="text-center text-gray-500">Your cart is empty.</p>
        ) : (
          <div className="space-y-4 max-h-96 overflow-y-auto">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b pb-3"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-16 w-16 object-contain"
                />
                <div className="flex-1 ml-4">
                  <p className="font-medium text-gray-800">{item.title}</p>
                  <p className="text-gray-600">${item.price}</p>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600 font-semibold hover:underline"
                >
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ✅ Main App Component
export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [addedMessage, setAddedMessage] = useState("");

  // Fetch products
  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  // Add to Cart function
  const addToCart = (product) => {
    const alreadyAdded = cart.find((item) => item.id === product.id);
    if (alreadyAdded) {
      alert("Item already added to the cart!");
      return;
    }

    setCart([...cart, product]);
    setAddedMessage(`${product.title.slice(0, 25)} added to cart!`);

    // Clear popup after 2 seconds
    setTimeout(() => setAddedMessage(""), 2000);
  };

  // Remove item from cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <Navbar cartCount={cart.length} openModal={() => setIsModalOpen(true)} />

      {/* ✅ Added-to-Cart Popup */}
      {addedMessage && (
        <div className="fixed top-20 right-6 bg-green-500 text-white px-4 py-2 rounded shadow-lg animate-fadeIn">
          {addedMessage}
        </div>
      )}

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>

      {/* Cart Modal */}
      {isModalOpen && (
        <CartModal
          cart={cart}
          closeModal={() => setIsModalOpen(false)}
          removeFromCart={removeFromCart}
        />
      )}
    </div>
  );
}

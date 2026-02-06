import { useState } from "react";
import ProductCard from "./ProductCard";
import Cart from "./Cart";

function Order({
  filteredProducts,
  category,
  setCategory,
  addToCart,
  cart,
  increaseQty,
  decreaseQty,
  removeItem,
}) {
  // 🔁 TOGGLE BETWEEN PRODUCTS & CART
  const [showCart, setShowCart] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900 py-12 text-gray-100">
      <div className="max-w-7xl mx-auto px-6">

        {/* ================= HEADER ROW ================= */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">

          {/* TITLE */}
          <h2 className="text-3xl font-bold text-white">
            Place Your Order
          </h2>

          {/* CART TOGGLE BUTTON */}
          <button
            onClick={() => setShowCart(!showCart)}
            className="bg-white text-gray-900 px-4 py-2 rounded-lg font-medium"
          >
            {showCart ? "← Back to Products" : `🛒 Cart (${cart.length})`}
          </button>
        </div>

        {/* ================= FILTER BUTTONS ================= */}
        {!showCart && (
          <div className="flex gap-3 mb-8 flex-wrap">
            {["all", "plate", "bowl"].map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition ${
                  category === cat
                    ? "bg-white text-gray-900"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700"
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        )}

        {/* ================= MAIN CONTENT ================= */}

        {/* 👉 PRODUCTS VIEW */}
        {!showCart && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                addToCart={addToCart}
                cart={cart}
                increaseQty={increaseQty}
                decreaseQty={decreaseQty}
              />
            ))}
          </div>
        )}

        {/* 👉 CART VIEW (SAME SECTION) */}
        {showCart && (
          <div className="max-w-xl">
            <Cart
              cart={cart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeItem={removeItem}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default Order;

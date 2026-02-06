import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import products from "./data/products";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Location from "./components/Location";
import Order from "./components/Order";
import AdminDashboard from "./components/AdminDashboard";

function App() {
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("all");

  // 🛒 ADD TO CART
  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((i) => i.id === product.id);
      if (found) {
        return prev.map((i) =>
          i.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  // ➕ INCREASE QTY
  const increaseQty = (id) => {
    setCart((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, quantity: i.quantity + 1 } : i
      )
    );
  };

  // ➖ DECREASE QTY (🔥 FIXED LOGIC)
  const decreaseQty = (id) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id
            ? { ...i, quantity: i.quantity - 1 }
            : i
        )
        .filter((i) => i.quantity > 0) // 🔥 0 hua to remove
    );
  };

  // ❌ REMOVE ITEM
  const removeItem = (id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  };

  // 🔎 FILTER PRODUCTS
  const filteredProducts =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <>
      {/* ✅ Navbar always visible */}
      <Navbar />

      <Routes>
        {/* 🏠 HOME */}
        <Route path="/" element={<Home />} />

        {/* ℹ️ ABOUT */}
        <Route path="/about" element={<About />} />

        {/* 🛒 ORDER */}
        <Route
          path="/order"
          element={
            <Order
              filteredProducts={filteredProducts}
              category={category}
              setCategory={setCategory}
              addToCart={addToCart}
              cart={cart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
              removeItem={removeItem}
            />
          }
        />

        {/* 📍 LOCATION */}
        <Route path="/location" element={<Location />} />

        {/* 🔐 ADMIN */}
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </>
  );
}

export default App;

function ProductCard({
  product,
  addToCart,
  cart,
  increaseQty,
  decreaseQty,
}) {
  // check if product already in cart
  const cartItem = cart.find((item) => item.id === product.id);

  return (
    <div className="bg-gray-800 p-4 rounded-xl shadow hover:shadow-lg transition">

      {/* PRODUCT IMAGE */}
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover rounded-lg mb-3"
      />

      {/* PRODUCT NAME */}
      <h3 className="text-lg font-bold text-white">
        {product.name}
      </h3>

      {/* DESCRIPTION */}
      <p className="text-sm text-gray-400 mt-1">
        {product.description}
      </p>

      {/* BUNDLE INFO */}
      <p className="mt-2 text-sm text-gray-300">
        📦 Bundle: {product.bundleSize} pcs
      </p>

      {/* PRICE */}
      <p className="font-semibold text-gray-200">
        ₹{product.price}
      </p>

      {/* ADD / REMOVE CONTROLS */}
      {!cartItem ? (
        // 👉 FIRST TIME: ADD TO CART
        <button
          onClick={() => addToCart(product)}
          className="mt-3 w-full bg-white text-gray-900 py-2 rounded-lg font-medium hover:bg-gray-200 transition"
        >
          Add to Cart
        </button>
      ) : (
        // 👉 ALREADY IN CART: -  QTY  +
        <div className="mt-3 flex items-center justify-between bg-gray-900 rounded-lg px-4 py-2">
          <button
            onClick={() => decreaseQty(product.id)}
            className="text-white text-xl font-bold"
          >
            −
          </button>

          <span className="text-white font-semibold">
            {cartItem.quantity}
          </span>

          <button
            onClick={() => increaseQty(product.id)}
            className="text-white text-xl font-bold"
          >
            +
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductCard;

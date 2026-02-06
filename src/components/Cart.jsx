import { useState } from "react";

function Cart({ cart, increaseQty, decreaseQty, removeItem }) {
  const phoneNumber = "916390758373";
  const upiId = "deepaksingh751817-2@okicici";
  const businessName = "Paper Plate Store";

  // 👤 CUSTOMER DETAILS
  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    distance: "",
  });

  // 💳 PAYMENT
  const [paymentMode, setPaymentMode] = useState(""); // cod | online
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);

  // 💰 SUBTOTAL
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // 🚚 DELIVERY LOGIC
  let deliveryCharge = 0;
  let deliveryNote = "";

  if (subtotal >= 1500) {
    deliveryCharge = 0;
    deliveryNote = "FREE (Order ≥ ₹1500)";
  } else if (customer.distance) {
    deliveryCharge = Number(customer.distance) * 2;
    deliveryNote = `₹2 × ${customer.distance} KM`;
  } else {
    deliveryNote = "₹2 per KM (distance optional)";
  }

  const grandTotal =
    customer.distance || subtotal >= 1500
      ? subtotal + deliveryCharge
      : subtotal;

  // 🔗 UPI LINK (IMPORTANT)
  const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(
    businessName
  )}&am=${grandTotal}&cu=INR`;

  // 📲 WHATSAPP ORDER
  const orderOnWhatsApp = () => {
    if (!customer.name || !customer.phone || !customer.address) {
      alert("Please fill Name, Phone and Address");
      return;
    }

    if (!paymentMode) {
      alert("Please select payment method");
      return;
    }

    if (paymentMode === "online" && !paymentConfirmed) {
      alert("Please complete online payment first");
      return;
    }

    let msg = `🧾 *${businessName} – New Order*%0A%0A`;

    msg += `👤 Name: ${customer.name}%0A`;
    msg += `📞 Phone: ${customer.phone}%0A`;
    msg += `📍 Address: ${customer.address}%0A`;
    if (customer.distance)
      msg += `📏 Distance: ${customer.distance} KM%0A`;

    msg += `💳 Payment: ${
      paymentMode === "cod"
        ? "Cash on Delivery"
        : "Online Payment (Paid)"
    }%0A%0A`;

    cart.forEach((item) => {
      msg += `${item.name}%0A`;
      msg += `Qty: ${item.quantity}%0A`;
      msg += `Amount: ₹${item.price * item.quantity}%0A%0A`;
    });

    msg += `Subtotal: ₹${subtotal}%0A`;
    msg += `Delivery: ${deliveryNote}%0A`;
    msg += `*Total: ₹${grandTotal}*`;

    window.open(`https://wa.me/${phoneNumber}?text=${msg}`, "_blank");
  };

  // 🔒 DISABLE ORDER BUTTON LOGIC
  const isOrderDisabled =
    !paymentMode ||
    (paymentMode === "online" && !paymentConfirmed);

  return (
    <div className="bg-gray-800 p-5 rounded-xl shadow-lg text-gray-100">

      <h2 className="text-xl font-bold mb-4 text-white">
        🛒 Your Cart
      </h2>

      {/* 👤 CUSTOMER DETAILS */}
      <div className="mb-4 space-y-2">
        <input
          placeholder="Customer Name"
          className="w-full bg-gray-900 border border-gray-700 p-2 rounded"
          value={customer.name}
          onChange={(e) =>
            setCustomer({ ...customer, name: e.target.value })
          }
        />

        <input
          placeholder="Mobile Number"
          className="w-full bg-gray-900 border border-gray-700 p-2 rounded"
          value={customer.phone}
          onChange={(e) =>
            setCustomer({ ...customer, phone: e.target.value })
          }
        />

        <textarea
          placeholder="Full Address"
          className="w-full bg-gray-900 border border-gray-700 p-2 rounded"
          value={customer.address}
          onChange={(e) =>
            setCustomer({ ...customer, address: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Distance (KM) – optional"
          className="w-full bg-gray-900 border border-gray-700 p-2 rounded"
          value={customer.distance}
          onChange={(e) =>
            setCustomer({ ...customer, distance: e.target.value })
          }
        />
      </div>

      {/* 🧺 CART ITEMS */}
      {cart.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center border-b border-gray-700 py-3"
        >
          <div>
            <p className="font-semibold text-white">{item.name}</p>
            <p className="text-sm text-gray-400">
              ₹{item.price} × {item.quantity}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => decreaseQty(item.id)}
              className="px-2 text-xl bg-gray-700 rounded"
            >
              −
            </button>

            <span className="font-semibold">{item.quantity}</span>

            <button
              onClick={() => increaseQty(item.id)}
              className="px-2 text-xl bg-gray-700 rounded"
            >
              +
            </button>

            <button
              onClick={() => removeItem(item.id)}
              className="text-red-400 ml-2"
            >
              ✕
            </button>
          </div>
        </div>
      ))}

      {/* 💰 TOTAL */}
      {cart.length > 0 && (
        <>
          <div className="mt-4 text-sm text-gray-300">
            <p>Subtotal: ₹{subtotal}</p>
            <p>Delivery: {deliveryNote}</p>
            <p className="text-lg font-bold text-white">
              Total: ₹{grandTotal}
            </p>
          </div>

          {/* 💳 PAYMENT OPTIONS */}
          <div className="mt-4">
            <p className="font-semibold mb-2 text-white">
              Payment Method
            </p>

            <label className="flex gap-2 mb-2">
              <input
                type="radio"
                name="payment"
                onChange={() => {
                  setPaymentMode("cod");
                  setPaymentConfirmed(true);
                }}
              />
              Cash on Delivery
            </label>

            <label className="flex gap-2">
              <input
                type="radio"
                name="payment"
                onChange={() => {
                  setPaymentMode("online");
                  setPaymentConfirmed(false);
                }}
              />
              Online Payment (UPI)
            </label>
          </div>

          {/* 🟣 ONLINE PAYMENT QR */}
          {paymentMode === "online" && (
            <div className="mt-4 bg-gray-900 border border-gray-700 rounded p-3 text-center">
              <p className="font-semibold mb-2 text-white">
                Pay via UPI
              </p>

              <a href={upiLink}>
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(
                    upiLink
                  )}`}
                  alt="UPI QR"
                  className="mx-auto cursor-pointer"
                />
              </a>

              <label className="flex items-center justify-center gap-2 mt-3 text-gray-300">
                <input
                  type="checkbox"
                  checked={paymentConfirmed}
                  onChange={(e) =>
                    setPaymentConfirmed(e.target.checked)
                  }
                />
                I have completed the payment
              </label>
            </div>
          )}

          {/* 📲 PLACE ORDER */}
          <button
            onClick={orderOnWhatsApp}
            disabled={isOrderDisabled}
            className={`mt-4 w-full py-2 rounded-lg font-semibold transition ${
              isOrderDisabled
                ? "bg-gray-600 cursor-not-allowed"
                : "bg-white text-gray-900 hover:bg-gray-200"
            }`}
          >
            Place Order on WhatsApp 📲
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;

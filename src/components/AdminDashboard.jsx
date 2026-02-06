import { useEffect, useState } from "react";

function AdminDashboard() {
  const [orders, setOrders] = useState([]);

  const loadOrders = () => {
    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(savedOrders);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const clearOrders = () => {
    if (window.confirm("Clear all orders?")) {
      localStorage.removeItem("orders");
      setOrders([]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">
          📊 Admin Order Dashboard
        </h1>

        <button
          onClick={loadOrders}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          🔄 Refresh
        </button>
      </div>

      <button
        onClick={clearOrders}
        className="mb-4 bg-red-500 text-white px-4 py-2 rounded"
      >
        Clear All Orders
      </button>

      {orders.length === 0 && (
        <p>No orders yet</p>
      )}

      {orders.map((order) => (
        <div
          key={order.id}
          className="bg-white p-4 rounded shadow mb-4"
        >
          <div className="flex justify-between">
            <p className="font-semibold">
              {order.customer.name}
            </p>
            <span className="text-sm text-gray-500">
              {order.date}
            </span>
          </div>

          <p className="text-sm">
            📞 {order.customer.phone}
          </p>
          <p className="text-sm">
            📍 {order.customer.address}
          </p>

          <hr className="my-2" />

          {order.cart.map((item, idx) => (
            <p key={idx}>
              {item.name} × {item.quantity}
            </p>
          ))}

          <p className="mt-2">
            💳 Payment:{" "}
            <b>
              {order.paymentMode === "cod"
                ? "Cash on Delivery"
                : "Online Paid"}
            </b>
          </p>

          <p className="font-bold">
            💰 Total: ₹{order.grandTotal}
          </p>
        </div>
      ))}
    </div>
  );
}

export default AdminDashboard;

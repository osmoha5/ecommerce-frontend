import { useState, useEffect } from "react";
import axios from "axios";
import { FiSearch } from "react-icons/fi";
import { backendUrl } from "../config";
import toast from "react-hot-toast";

function AdminOrders() {
  const [orders, setOrders] = useState([]);

  // Fetch All Orders
  const fetchOrders = async () => {
    try {
      const token = localStorage.getItem("adminToken");

      const response = await axios.get(
        `${backendUrl}/api/order/all`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.data.success) {
        setOrders(response.data.orders);
      }
    } catch (error) {
      console.log(error);
      toast.error("Failed to fetch orders");
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div>
        <dashboard/>
    
    <div className="min-h-screen bg-gray-50 p-6 md:p-10">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Orders
          </h1>

          <p className="text-gray-500 mt-2">
            Manage and view all customer orders.
          </p>
        </div>

        {/* Search */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 mb-6 flex items-center gap-3">
          <FiSearch size={20} className="text-gray-400" />

          <input
            type="text"
            placeholder="Search orders..."
            className="w-full outline-none"
          />
        </div>

        {/* Orders Table */}
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-gray-50 border-b border-gray-200 text-sm font-semibold text-gray-500">

            <div className="col-span-2">
              Order ID
            </div>

            <div className="col-span-3">
              Customer
            </div>

            <div className="col-span-3">
              Products
            </div>

            <div className="col-span-2">
              Total
            </div>

            <div className="col-span-2">
              Date
            </div>

          </div>

          {/* Order Rows */}
          {orders.map((order) => (
            <div
              key={order._id}
              className="grid grid-cols-12 gap-4 items-center px-6 py-5 border-b border-gray-100"
            >

              {/* Order ID */}
              <div className="col-span-2">
                <p className="text-sm font-medium text-gray-700">
                  #{order._id.slice(-6)}
                </p>
              </div>

              {/* Customer */}
              <div className="col-span-3">
                <p className="font-semibold text-gray-800">
                  {order.user?.name}
                </p>

                <p className="text-xs text-gray-400 mt-1">
                  {order.user?.email}
                </p>
              </div>

              {/* Products */}
              <div className="col-span-3">
                {order.items.map((item, index) => (
                  <div key={index} className="mb-1">
                    <p className="text-sm text-gray-700">
                      {item.product?.title}
                    </p>

                    <p className="text-xs text-gray-400">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                ))}
              </div>

              {/* Total Amount */}
              <div className="col-span-2">
                <p className="font-semibold text-gray-800">
                  ${order.totalAmount}
                </p>
              </div>

              {/* Date */}
              <div className="col-span-2">
                <p className="text-sm text-gray-600">
                  {new Date(order.createdAt).toLocaleDateString()}
                </p>
              </div>

            </div>
          ))}

          {/* Empty State */}
          {orders.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              No orders found.
            </div>
          )}

        </div>

      </div>
    </div>
    </div>
  );
}

export default AdminOrders;
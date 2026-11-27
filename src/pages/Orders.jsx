import React, { useState, useEffect } from "react";
import { api } from "../services/api";

const Orders = () => {
  const [ordersData, setOrdersData] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadOrdersData = async () => {
    setLoading(true);

    try {
      const data = await api.getOrders();
      setOrdersData(data);
    } catch (error) {
      console.error("ProductData loading failed:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrdersData();
  }, []);

  if (loading && !ordersData) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-12 h-12 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!ordersData) {
    return (
      <div className="p-6 bg-white rounded-xl border border-gray-200">
        <div>
          <p>Order data not available</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-2xl overflow-x-auto shadow-lg">
        <table className="w-full cursor-pointer">
          <thead
            className="bg-indigo-900 text-white uppercase
                 text-xs tracking-wider"
          >
            <tr className="border-b border-gray-200 text-xs ">
              <th className="px-5 py-3.5 text-left font-light">Order Id</th>
              <th className="px-5 py-3.5 text-left font-light">Customer</th>
              <th className="px-5 py-3.5 text-left font-light">Total</th>
              <th className="px-5 py-3.5 text-left font-light">Items</th>
              <th className="px-5 py-3.5 text-left font-light ">Status</th>
              <th className="px-5 py-3.5 text-left font-light ">Date</th>
            </tr>
          </thead>

          <tbody>
            {ordersData.items.map((order) => (
              <tr
                key={order.id}
                className="border-b border-gray-100 hover:bg-indigo-50 transition-colors duration-200"
              >
                <td className="px-5 py-4 font-light text-sm text-left">
                  #{order.id}
                </td>
                <td className="px-5 py-4 font-light text-sm text-left">
                  {order.customer}
                </td>
                <td className="px-5 py-4 font-light text-sm text-left">
                  {order.total}
                </td>
                <td className="px-5 py-4 font-light text-sm text-left">
                  {order.items}
                </td>
                <td className="px-5 py-4 font-light text-sm text-left">
                  {order.status}
                </td>
                <td className="px-5 py-4 font-light text-sm text-left">
                  {order.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default Orders;

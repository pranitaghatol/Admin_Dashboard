import React, { useEffect, useState } from "react";
import Pagination from "../components/Pagination";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const ordersPerPage = 10;

  // Fetch orders and customer details
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const [cartResponse, userResponse] = await Promise.all([
          fetch("https://dummyjson.com/carts"),
          fetch("https://dummyjson.com/users?limit=0"),
        ]);

        if (!cartResponse.ok || !userResponse.ok) {
          throw new Error("Failed to fetch orders");
        }

        const cartData = await cartResponse.json();
        const userData = await userResponse.json();

        const formattedOrders = cartData.carts.map((cart) => {
          const customer = userData.users.find(
            (user) => user.id === cart.userId,
          );

          return {
            id: cart.id,
            customer: customer
              ? `${customer.firstName} ${customer.lastName}`
              : "Unknown Customer",
            totalItems: cart.totalQuantity,
            total: cart.total,
            status: ["Delivered", "Pending", "Processing"][cart.id % 3],
            date: new Date(
              Date.now() - cart.id * 24 * 60 * 60 * 1000,
            ).toLocaleDateString("en-IN"),
          };
        });

        setOrders(formattedOrders);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Search orders by customer name or order ID
  const filteredOrders = orders.filter((order) => {
    const search = searchTerm.trim().toLowerCase();

    return (
      order.customer.toLowerCase().includes(search) ||
      order.id.toString().includes(search)
    );
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;

  const currentOrders = filteredOrders.slice(
    indexOfFirstOrder,
    indexOfLastOrder,
  );

  // Handle page change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Handle search
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  // Clear search
  const clearSearch = () => {
    setSearchTerm("");
    setCurrentPage(1);
  };

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">Loading orders...</div>
    );
  }

  if (error) {
    return <div className="p-6 text-center text-red-500">{error}</div>;
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-5 border-b border-gray-100">
        {/* Title */}
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Orders</h2>
          <p className="text-sm text-gray-500 mt-1">
            Manage and track your customer orders
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <input
            type="text"
            placeholder="Search orders or customers..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-full px-4 py-2.5 pr-10 text-sm bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
          />

          {/* Clear Button */}
          {searchTerm && (
            <button
              type="button"
              onClick={clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 text-xl cursor-pointer"
              title="Clear search"
            >
              &times;
            </button>
          )}
        </div>
      </div>

      {/* Orders Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm cursor-pointer">
          <thead className="bg-indigo-900 text-white">
            <tr>
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Total Items</th>
              <th className="px-6 py-4">Total Amount</th>
              <th className="px-6 py-4">Order Date</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {currentOrders.length > 0 ? (
              currentOrders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-indigo-50 transition-colors duration-200"
                >
                  <td className="px-6 py-4 font-light text-indigo-600">
                    #{order.id}
                  </td>

                  <td className="px-6 py-4 text-gray-700 font-light">
                    {order.customer}
                  </td>

                  <td className="px-6 py-4 text-gray-600">
                    {order.totalItems}
                  </td>

                  <td className="px-6 py-4 text-gray-700 font-light">
                    ₹ {order.total.toFixed(2)}
                  </td>

                  <td className="px-6 py-4 text-gray-600">{order.date}</td>

                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-light ${
                        order.status === "Delivered"
                          ? "bg-green-100 text-green-700"
                          : order.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-blue-100 text-blue-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="px-6 py-10 text-center text-gray-500"
                >
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {filteredOrders.length > 0 && (
        <div className="p-5 border-t border-gray-100">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredOrders.length}
            itemsPerPage={ordersPerPage}
            onPageChange={handlePageChange}
            itemName="orders"
          />
        </div>
      )}
    </div>
  );
};

export default Orders;

// import React, { useEffect, useState } from "react";
// import Pagination from "../components/Pagination";

// const Orders = () => {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [searchTerm, setSearchTerm] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);

//   const ordersPerPage = 10;

//   // Fetch orders and customer details
//   useEffect(() => {
//     const fetchOrders = async () => {
//       try {
//         const [cartResponse, userResponse] = await Promise.all([
//           fetch("https://dummyjson.com/carts"),
//           fetch("https://dummyjson.com/users?limit=0"),
//         ]);

//         if (!cartResponse.ok || !userResponse.ok) {
//           throw new Error("Failed to fetch orders");
//         }

//         const cartData = await cartResponse.json();
//         const userData = await userResponse.json();

//         const formattedOrders = cartData.carts.map((cart) => {
//           const customer = userData.users.find(
//             (user) => user.id === cart.userId,
//           );

//           return {
//             id: cart.id,
//             customer: customer
//               ? `${customer.firstName} ${customer.lastName}`
//               : "Unknown Customer",
//             totalItems: cart.totalQuantity,
//             total: cart.total,
//             status: ["Delivered", "Pending", "Processing"][cart.id % 3],
//             date: new Date(
//               Date.now() - cart.id * 24 * 60 * 60 * 1000,
//             ).toLocaleDateString("en-IN"),
//           };
//         });

//         setOrders(formattedOrders);
//       } catch (error) {
//         setError(error.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchOrders();
//   }, []);

//   // Search orders by customer name or order ID
//   const filteredOrders = orders.filter((order) => {
//     const search = searchTerm.trim().toLowerCase();

//     return (
//       order.customer.toLowerCase().includes(search) ||
//       order.id.toString().includes(search)
//     );
//   });

//   // Pagination calculations
//   const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

//   const indexOfLastOrder = currentPage * ordersPerPage;
//   const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;

//   const currentOrders = filteredOrders.slice(
//     indexOfFirstOrder,
//     indexOfLastOrder,
//   );

//   // Handle page change
//   const handlePageChange = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   // Handle search
//   const handleSearch = (e) => {
//     setSearchTerm(e.target.value);
//     setCurrentPage(1);
//   };

//   // Clear search
//   const clearSearch = () => {
//     setSearchTerm("");
//     setCurrentPage(1);
//   };

//   if (loading) {
//     return (
//       <div className="p-6 text-center text-gray-500">Loading orders...</div>
//     );
//   }

//   if (error) {
//     return <div className="p-6 text-center text-red-500">{error}</div>;
//   }

//   return (
//     <div className="bg-white rounded-xl shadow-sm border border-gray-100">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-5 border-b border-gray-100">
//         {/* Title */}
//         <div>
//           <h2 className="text-xl font-semibold text-gray-800">Orders</h2>
//           <p className="text-sm text-gray-500 mt-1">
//             Manage and track your customer orders
//           </p>
//         </div>

//         {/* Search Input */}
//         <div className="relative w-full sm:w-72">
//           <input
//             type="text"
//             placeholder="Search orders or customers..."
//             value={searchTerm}
//             onChange={handleSearch}
//             className="w-full px-4 py-2.5 pr-10 text-sm bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
//           />

//           {/* Clear Button */}
//           {searchTerm && (
//             <button
//               type="button"
//               onClick={clearSearch}
//               className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 text-xl cursor-pointer"
//               title="Clear search"
//             >
//               &times;
//             </button>
//           )}
//         </div>
//       </div>

//       {/* Orders Table */}
//       <div className="overflow-x-auto">
//         <table className="w-full text-left text-sm cursor-pointer">
//           <thead className="bg-indigo-900 text-white">
//             <tr>
//               <th className="px-6 py-4">Order ID</th>
//               <th className="px-6 py-4">Customer</th>
//               <th className="px-6 py-4">Total Items</th>
//               <th className="px-6 py-4">Total Amount</th>
//               <th className="px-6 py-4">Order Date</th>
//               <th className="px-6 py-4">Status</th>
//             </tr>
//           </thead>

//           <tbody className="divide-y divide-gray-100">
//             {currentOrders.length > 0 ? (
//               currentOrders.map((order) => (
//                 <tr
//                   key={order.id}
//                   className="hover:bg-indigo-50 transition-colors duration-200"
//                 >
//                   <td className="px-6 py-4 font-light text-indigo-600">
//                     #{order.id}
//                   </td>

//                   <td className="px-6 py-4 text-gray-700 font-light">
//                     {order.customer}
//                   </td>

//                   <td className="px-6 py-4 text-gray-600">
//                     {order.totalItems}
//                   </td>

//                   <td className="px-6 py-4 text-gray-700 font-light">
//                     ₹ {order.total.toFixed(2)}
//                   </td>

//                   <td className="px-6 py-4 text-gray-600">{order.date}</td>

//                   <td className="px-6 py-4">
//                     <span
//                       className={`px-3 py-1 rounded-full text-xs font-light ${
//                         order.status === "Delivered"
//                           ? "bg-green-100 text-green-700"
//                           : order.status === "Pending"
//                             ? "bg-yellow-100 text-yellow-700"
//                             : "bg-blue-100 text-blue-700"
//                       }`}
//                     >
//                       {order.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td
//                   colSpan="6"
//                   className="px-6 py-10 text-center text-gray-500"
//                 >
//                   No orders found.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       {filteredOrders.length > 0 && (
//         <div className="p-5 border-t border-gray-100">
//           <Pagination
//             currentPage={currentPage}
//             totalPages={totalPages}
//             totalItems={filteredOrders.length}
//             itemsPerPage={ordersPerPage}
//             onPageChange={handlePageChange}
//             itemName="orders"
//           />
//         </div>
//       )}
//     </div>
//   );
// };

// export default Orders;

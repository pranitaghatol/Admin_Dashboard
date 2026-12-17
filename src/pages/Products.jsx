import React, { useState, useEffect } from "react";
import Pagination from "../components/Pagination";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search state
  const [searchTerm, setSearchTerm] = useState("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 10;

  // Fetch Products
  const fetchProducts = async () => {
    try {
      const response = await fetch("https://dummyjson.com/products");

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();
      setProducts(data.products);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Search Products by Name and Category
  const filteredProducts = products.filter((product) => {
    return (
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Pagination calculations
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const indexOfLastProduct = currentPage * productsPerPage;

  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct,
  );

  // Page number change
  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  // Search input change
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  if (loading) {
    return <p className="p-5">Loading products...</p>;
  }

  if (error) {
    return <p className="p-5 text-red-500">{error}</p>;
  }

  return (
    <div className="bg-white w-full rounded-xl border border-gray-200 shadow-sm overflow-hidden">
      {/* Search Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5">
        <h2 className="text-lg font-semibold text-gray-800">Products List</h2>

        <div className="relative w-full sm:w-72">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="7" strokeWidth="2" />
            <path d="m16 16 4 4" strokeWidth="2" strokeLinecap="round" />
          </svg>

          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-full pl-10 pr-10 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg outline-none
            focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100
            transition-all duration-200"
          />

          {searchTerm && (
            <button
              onClick={() => {
                setSearchTerm("");
                setCurrentPage(1);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 text-lg cursor-pointer"
              title="Clear search"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Product Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm cursor-pointer">
          <thead className="bg-indigo-900 text-white">
            <tr className="text-xs">
              <th className="px-5 py-4 tracking-wider">PRODUCT</th>
              <th className="px-5 py-4 tracking-wider">CATEGORY</th>
              <th className="px-5 py-4 tracking-wider">PRICE</th>
              <th className="px-5 py-4 tracking-wider">STOCK</th>
              <th className="px-5 py-4 tracking-wider">STATUS</th>
            </tr>
          </thead>

          <tbody>
            {currentProducts.length > 0 ? (
              currentProducts.map((product) => (
                <tr
                  key={product.id}
                  className="border-b border-gray-100 hover:bg-indigo-50 transition-colors duration-200"
                >
                  <td className="px-5 py-4 font-light text-sm">
                    {product.title}
                  </td>

                  <td className="px-5 py-4 font-light text-sm capitalize">
                    {product.category}
                  </td>

                  <td className="px-5 py-4 font-light text-sm">
                    ₹ {product.price}
                  </td>

                  <td className="px-5 py-4 font-light text-sm">
                    {product.stock}
                  </td>

                  <td className="px-5 py-4 font-light text-sm">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        product.availabilityStatus === "In Stock"
                          ? "bg-green-100 text-green-800"
                          : product.availabilityStatus === "Low Stock"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                      }`}
                    >
                      {product.availabilityStatus}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="text-center py-10 text-gray-500 text-sm"
                >
                  No products found matching "{searchTerm}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        totalItems={filteredProducts.length}
        itemsPerPage={productsPerPage}
        onPageChange={handlePageChange}
        itemName="products"
      />
    </div>
  );
};

export default Products;

// import React, { useState, useEffect } from "react";
// import Pagination from "../components/Pagination";

// const Products = () => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // Search state
//   const [searchTerm, setSearchTerm] = useState("");

//   // Pagination state
//   const [currentPage, setCurrentPage] = useState(1);
//   const productsPerPage = 10;

//   // Fetch Products
//   const fetchProducts = async () => {
//     try {
//       const response = await fetch("https://dummyjson.com/products");

//       if (!response.ok) {
//         throw new Error("Failed to fetch products");
//       }

//       const data = await response.json();
//       setProducts(data.products);
//     } catch (error) {
//       setError(error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   // Search Products by Name and Category
//   const filteredProducts = products.filter((product) => {
//     return (
//       product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       product.category.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//   });

//   // Pagination calculations
//   const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

//   const indexOfLastProduct = currentPage * productsPerPage;

//   const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

//   const currentProducts = filteredProducts.slice(
//     indexOfFirstProduct,
//     indexOfLastProduct,
//   );

//   // Page number change
//   const handlePageChange = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   // Search input change
//   const handleSearch = (e) => {
//     setSearchTerm(e.target.value);
//     setCurrentPage(1);
//   };

//   if (loading) {
//     return <p className="p-5">Loading products...</p>;
//   }

//   if (error) {
//     return <p className="p-5 text-red-500">{error}</p>;
//   }

//   return (
//     <div className="bg-white w-full rounded-xl border border-gray-200 shadow-sm overflow-hidden">
//       {/* Search Section */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-5">
//         <h2 className="text-lg font-semibold text-gray-800">Products List</h2>

//         <div className="relative w-full sm:w-72">
//           <svg
//             className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//           >
//             <circle cx="11" cy="11" r="7" strokeWidth="2" />
//             <path d="m16 16 4 4" strokeWidth="2" strokeLinecap="round" />
//           </svg>

//           <input
//             type="text"
//             placeholder="Search products..."
//             value={searchTerm}
//             onChange={handleSearch}
//             className="w-full pl-10 pr-10 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg outline-none
//             focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100
//             transition-all duration-200"
//           />

//           {searchTerm && (
//             <button
//               onClick={() => {
//                 setSearchTerm("");
//                 setCurrentPage(1);
//               }}
//               className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-500 text-lg cursor-pointer"
//               title="Clear search"
//             >
//               ×
//             </button>
//           )}
//         </div>
//       </div>

//       {/* Product Table */}
//       <div className="overflow-x-auto">
//         <table className="w-full text-left text-sm cursor-pointer">
//           <thead className="bg-indigo-900 text-white">
//             <tr className="text-xs">
//               <th className="px-5 py-4 tracking-wider">PRODUCT</th>
//               <th className="px-5 py-4 tracking-wider">CATEGORY</th>
//               <th className="px-5 py-4 tracking-wider">PRICE</th>
//               <th className="px-5 py-4 tracking-wider">STOCK</th>
//               <th className="px-5 py-4 tracking-wider">STATUS</th>
//             </tr>
//           </thead>

//           <tbody>
//             {currentProducts.length > 0 ? (
//               currentProducts.map((product) => (
//                 <tr
//                   key={product.id}
//                   className="border-b border-gray-100 hover:bg-indigo-50 transition-colors duration-200"
//                 >
//                   <td className="px-5 py-4 font-light text-sm">
//                     {product.title}
//                   </td>

//                   <td className="px-5 py-4 font-light text-sm capitalize">
//                     {product.category}
//                   </td>

//                   <td className="px-5 py-4 font-light text-sm">
//                     ₹ {product.price}
//                   </td>

//                   <td className="px-5 py-4 font-light text-sm">
//                     {product.stock}
//                   </td>

//                   <td className="px-5 py-4 font-light text-sm">
//                     <span
//                       className={`px-3 py-1 rounded-full text-sm ${
//                         product.availabilityStatus === "In Stock"
//                           ? "bg-green-100 text-green-800"
//                           : product.availabilityStatus === "Low Stock"
//                             ? "bg-yellow-100 text-yellow-800"
//                             : "bg-red-100 text-red-800"
//                       }`}
//                     >
//                       {product.availabilityStatus}
//                     </span>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td
//                   colSpan="5"
//                   className="text-center py-10 text-gray-500 text-sm"
//                 >
//                   No products found matching "{searchTerm}"
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <Pagination
//         currentPage={currentPage}
//         totalPages={totalPages}
//         totalItems={filteredProducts.length}
//         itemsPerPage={productsPerPage}
//         onPageChange={handlePageChange}
//         itemName="products"
//       />
//     </div>
//   );
// };

// export default Products;

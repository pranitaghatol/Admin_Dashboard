import React from "react";

const Pagination = ({
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  itemName = "products",
}) => {
  const indexOfLastItem = currentPage * itemsPerPage;

  const indexOfFirstItem = indexOfLastItem - itemsPerPage;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-5 py-4 bg-gray-50 border-t border-gray-200">
      {/* Showing Products */}
      <p className="text-sm text-gray-500">
        Showing{" "}
        <span className="font-semibold text-gray-800">
          {totalItems === 0 ? 0 : indexOfFirstItem + 1}
        </span>{" "}
        to{" "}
        <span className="font-semibold text-gray-800">
          {Math.min(indexOfLastItem, totalItems)}
        </span>{" "}
        of <span className="font-semibold text-gray-800">{totalItems}</span>{" "}
        {itemName}
      </p>

      {/* Pagination Buttons */}
      <div className="flex items-center gap-1">
        {/* Previous */}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="group flex items-center gap-2 px-4 py-2 text-sm font-medium
          rounded-lg border border-indigo-200 bg-white text-indigo-700
          shadow-sm transition-all duration-300
          hover:bg-indigo-900 hover:text-white hover:border-indigo-900
          hover:shadow-lg hover:-translate-x-1
          disabled:opacity-40 disabled:cursor-not-allowed
          disabled:hover:translate-x-0 disabled:hover:bg-white
          disabled:hover:text-indigo-700 disabled:hover:shadow-sm cursor-pointer"
        >
          <span className="transition-transform duration-300 group-hover:-translate-x-1">
            ←
          </span>
          Prev
        </button>

        {/* Page Numbers */}
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            key={index + 1}
            onClick={() => onPageChange(index + 1)}
            className={`w-9 h-9 rounded-lg text-sm font-medium transition ${
              currentPage === index + 1
                ? "bg-indigo-900 text-white shadow-md"
                : "bg-white text-gray-600 border border-gray-200 hover:bg-indigo-100 hover:text-indigo-700 cursor-pointer"
            }`}
          >
            {index + 1}
          </button>
        ))}

        {/* Next */}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
          className="group flex items-center gap-2 px-4 py-2 text-sm font-medium
          rounded-lg bg-indigo-900 text-white shadow-md
          transition-all duration-300
          hover:bg-indigo-700 hover:shadow-lg hover:translate-x-1
          hover:scale-105
          disabled:opacity-40 disabled:cursor-not-allowed
          disabled:hover:translate-x-0 disabled:hover:scale-100
          disabled:hover:bg-indigo-900 disabled:hover:shadow-md cursor-pointer"
        >
          Next
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </button>
      </div>
    </div>
  );
};

export default Pagination;

// import React from "react";

// const Pagination = ({
//   currentPage,
//   totalPages,
//   totalItems,
//   itemsPerPage,
//   onPageChange,
//   itemName = "products",
// }) => {
//   const indexOfLastItem = currentPage * itemsPerPage;

//   const indexOfFirstItem = indexOfLastItem - itemsPerPage;

//   return (
//     <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-5 py-4 bg-gray-50 border-t border-gray-200">
//       {/* Showing Products */}
//       <p className="text-sm text-gray-500">
//         Showing{" "}
//         <span className="font-semibold text-gray-800">
//           {totalItems === 0 ? 0 : indexOfFirstItem + 1}
//         </span>{" "}
//         to{" "}
//         <span className="font-semibold text-gray-800">
//           {Math.min(indexOfLastItem, totalItems)}
//         </span>{" "}
//         of <span className="font-semibold text-gray-800">{totalItems}</span>{" "}
//         {itemName}
//       </p>

//       {/* Pagination Buttons */}
//       <div className="flex items-center gap-1">
//         {/* Previous */}
//         <button
//           onClick={() => onPageChange(currentPage - 1)}
//           disabled={currentPage === 1}
//           className="group flex items-center gap-2 px-4 py-2 text-sm font-medium
//           rounded-lg border border-indigo-200 bg-white text-indigo-700
//           shadow-sm transition-all duration-300
//           hover:bg-indigo-900 hover:text-white hover:border-indigo-900
//           hover:shadow-lg hover:-translate-x-1
//           disabled:opacity-40 disabled:cursor-not-allowed
//           disabled:hover:translate-x-0 disabled:hover:bg-white
//           disabled:hover:text-indigo-700 disabled:hover:shadow-sm cursor-pointer"
//         >
//           <span className="transition-transform duration-300 group-hover:-translate-x-1">
//             ←
//           </span>
//           Prev
//         </button>

//         {/* Page Numbers */}
//         {Array.from({ length: totalPages }, (_, index) => (
//           <button
//             key={index + 1}
//             onClick={() => onPageChange(index + 1)}
//             className={`w-9 h-9 rounded-lg text-sm font-medium transition ${
//               currentPage === index + 1
//                 ? "bg-indigo-900 text-white shadow-md"
//                 : "bg-white text-gray-600 border border-gray-200 hover:bg-indigo-100 hover:text-indigo-700 cursor-pointer"
//             }`}
//           >
//             {index + 1}
//           </button>
//         ))}

//         {/* Next */}
//         <button
//           onClick={() => onPageChange(currentPage + 1)}
//           disabled={currentPage === totalPages || totalPages === 0}
//           className="group flex items-center gap-2 px-4 py-2 text-sm font-medium
//           rounded-lg bg-indigo-900 text-white shadow-md
//           transition-all duration-300
//           hover:bg-indigo-700 hover:shadow-lg hover:translate-x-1
//           hover:scale-105
//           disabled:opacity-40 disabled:cursor-not-allowed
//           disabled:hover:translate-x-0 disabled:hover:scale-100
//           disabled:hover:bg-indigo-900 disabled:hover:shadow-md cursor-pointer"
//         >
//           Next
//           <span className="transition-transform duration-300 group-hover:translate-x-1">
//             →
//           </span>
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Pagination;

import React, { useState, useEffect } from "react";
import Pagination from "../components/Pagination";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const usersPerPage = 10;

  // Fetch Users
  const fetchUsers = async () => {
    try {
      const response = await fetch("https://dummyjson.com/users");

      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();
      setUsers(data.users);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Search Users
  const filteredUsers = users.filter((user) => {
    const fullName = `${user.firstName} ${user.lastName}`;

    return (
      fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.company?.title?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;

  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  if (loading) {
    return <p className="p-4 text-sm text-gray-500 sm:p-6">Loading users...</p>;
  }

  if (error) {
    return <p className="p-4 text-sm text-red-500 sm:p-6">{error}</p>;
  }

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      {/* Search Header */}
      <div className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5">
        <div>
          <h2 className="text-base font-semibold text-gray-800 sm:text-lg">
            Users List
          </h2>

          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
            Manage and view all users
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64 md:w-72">
          <svg
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="7" strokeWidth="2" />
            <path d="m16 16 4 4" strokeWidth="2" strokeLinecap="round" />
          </svg>

          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={handleSearch}
            className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-10 text-sm outline-none transition-all duration-200 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
          />

          {searchTerm && (
            <button
              onClick={() => {
                setSearchTerm("");
                setCurrentPage(1);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-lg text-gray-400 hover:text-red-500"
              title="Clear search"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Users Table */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[650px] text-left text-xs sm:text-sm">
          {/* Table Header */}
          <thead className="bg-indigo-900 text-white">
            <tr className="text-[10px] uppercase tracking-wider sm:text-xs">
              <th className="whitespace-nowrap px-3 py-3 font-semibold sm:px-5 sm:py-4">
                User
              </th>

              <th className="whitespace-nowrap px-3 py-3 font-semibold sm:px-5 sm:py-4">
                Email
              </th>

              <th className="whitespace-nowrap px-3 py-3 font-semibold sm:px-5 sm:py-4">
                Role
              </th>

              <th className="whitespace-nowrap px-3 py-3 font-semibold sm:px-5 sm:py-4">
                Status
              </th>

              <th className="whitespace-nowrap px-3 py-3 font-semibold sm:px-5 sm:py-4">
                Joined
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody>
            {currentUsers.length > 0 ? (
              currentUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-gray-100 transition-colors duration-200 hover:bg-indigo-50"
                >
                  {/* User */}
                  <td className="whitespace-nowrap px-3 py-3 sm:px-5 sm:py-4">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <img
                        src={user.image}
                        alt={user.firstName}
                        className="h-8 w-8 rounded-full object-cover sm:h-10 sm:w-10"
                      />

                      <span className="font-medium text-gray-700">
                        {user.firstName} {user.lastName}
                      </span>
                    </div>
                  </td>

                  {/* Email */}
                  <td className="whitespace-nowrap px-3 py-3 text-gray-600 sm:px-5 sm:py-4">
                    {user.email}
                  </td>

                  {/* Role */}
                  <td className="whitespace-nowrap px-3 py-3 text-gray-600 sm:px-5 sm:py-4">
                    {user.company?.title || "Employee"}
                  </td>

                  {/* Status */}
                  <td className="whitespace-nowrap px-3 py-3 sm:px-5 sm:py-4">
                    <span className="inline-block rounded-full bg-green-100 px-2 py-1 text-[10px] font-medium text-green-700 sm:px-3 sm:text-xs">
                      Active
                    </span>
                  </td>

                  {/* Joined */}
                  <td className="whitespace-nowrap px-3 py-3 text-gray-600 sm:px-5 sm:py-4">
                    {user.birthDate || "N/A"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  className="px-3 py-10 text-center text-sm text-gray-500"
                >
                  No users found matching "{searchTerm}"
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="overflow-x-auto">
        <div className="min-w-0">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalItems={filteredUsers.length}
            itemsPerPage={usersPerPage}
            onPageChange={handlePageChange}
            itemName="users"
          />
        </div>
      </div>
    </div>
  );
};

export default Users;

// import React, { useState, useEffect } from "react";
// import Pagination from "../components/Pagination";

// const Users = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   const [searchTerm, setSearchTerm] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);

//   const usersPerPage = 10;

//   // Fetch Users
//   const fetchUsers = async () => {
//     try {
//       const response = await fetch("https://dummyjson.com/users");

//       if (!response.ok) {
//         throw new Error("Failed to fetch users");
//       }

//       const data = await response.json();
//       setUsers(data.users);
//     } catch (error) {
//       setError(error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchUsers();
//   }, []);

//   // Search Users
//   const filteredUsers = users.filter((user) => {
//     const fullName = `${user.firstName} ${user.lastName}`;

//     return (
//       fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       user.company?.title?.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//   });

//   // Pagination
//   const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

//   const indexOfLastUser = currentPage * usersPerPage;
//   const indexOfFirstUser = indexOfLastUser - usersPerPage;

//   const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

//   const handlePageChange = (pageNumber) => {
//     setCurrentPage(pageNumber);
//   };

//   const handleSearch = (e) => {
//     setSearchTerm(e.target.value);
//     setCurrentPage(1);
//   };

//   if (loading) {
//     return <p className="p-4 text-sm text-gray-500 sm:p-6">Loading users...</p>;
//   }

//   if (error) {
//     return <p className="p-4 text-sm text-red-500 sm:p-6">{error}</p>;
//   }

//   return (
//     <div className="w-full min-w-0 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
//       {/* Search Header */}
//       <div className="flex flex-col gap-3 p-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:p-5">
//         <div>
//           <h2 className="text-base font-semibold text-gray-800 sm:text-lg">
//             Users List
//           </h2>

//           <p className="mt-1 text-xs text-gray-500 sm:text-sm">
//             Manage and view all users
//           </p>
//         </div>

//         {/* Search */}
//         <div className="relative w-full sm:w-64 md:w-72">
//           <svg
//             className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//           >
//             <circle cx="11" cy="11" r="7" strokeWidth="2" />
//             <path d="m16 16 4 4" strokeWidth="2" strokeLinecap="round" />
//           </svg>

//           <input
//             type="text"
//             placeholder="Search users..."
//             value={searchTerm}
//             onChange={handleSearch}
//             className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 pl-10 pr-10 text-sm outline-none transition-all duration-200 focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-100"
//           />

//           {searchTerm && (
//             <button
//               onClick={() => {
//                 setSearchTerm("");
//                 setCurrentPage(1);
//               }}
//               className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-lg text-gray-400 hover:text-red-500"
//               title="Clear search"
//             >
//               ×
//             </button>
//           )}
//         </div>
//       </div>

//       {/* Users Table */}
//       <div className="w-full overflow-x-auto">
//         <table className="w-full min-w-[650px] text-left text-xs sm:text-sm">
//           {/* Table Header */}
//           <thead className="bg-indigo-900 text-white">
//             <tr className="text-[10px] uppercase tracking-wider sm:text-xs">
//               <th className="whitespace-nowrap px-3 py-3 font-semibold sm:px-5 sm:py-4">
//                 User
//               </th>

//               <th className="whitespace-nowrap px-3 py-3 font-semibold sm:px-5 sm:py-4">
//                 Email
//               </th>

//               <th className="whitespace-nowrap px-3 py-3 font-semibold sm:px-5 sm:py-4">
//                 Role
//               </th>

//               <th className="whitespace-nowrap px-3 py-3 font-semibold sm:px-5 sm:py-4">
//                 Status
//               </th>

//               <th className="whitespace-nowrap px-3 py-3 font-semibold sm:px-5 sm:py-4">
//                 Joined
//               </th>
//             </tr>
//           </thead>

//           {/* Table Body */}
//           <tbody>
//             {currentUsers.length > 0 ? (
//               currentUsers.map((user) => (
//                 <tr
//                   key={user.id}
//                   className="border-b border-gray-100 transition-colors duration-200 hover:bg-indigo-50"
//                 >
//                   {/* User */}
//                   <td className="whitespace-nowrap px-3 py-3 sm:px-5 sm:py-4">
//                     <div className="flex items-center gap-2 sm:gap-3">
//                       <img
//                         src={user.image}
//                         alt={user.firstName}
//                         className="h-8 w-8 rounded-full object-cover sm:h-10 sm:w-10"
//                       />

//                       <span className="font-medium text-gray-700">
//                         {user.firstName} {user.lastName}
//                       </span>
//                     </div>
//                   </td>

//                   {/* Email */}
//                   <td className="whitespace-nowrap px-3 py-3 text-gray-600 sm:px-5 sm:py-4">
//                     {user.email}
//                   </td>

//                   {/* Role */}
//                   <td className="whitespace-nowrap px-3 py-3 text-gray-600 sm:px-5 sm:py-4">
//                     {user.company?.title || "Employee"}
//                   </td>

//                   {/* Status */}
//                   <td className="whitespace-nowrap px-3 py-3 sm:px-5 sm:py-4">
//                     <span className="inline-block rounded-full bg-green-100 px-2 py-1 text-[10px] font-medium text-green-700 sm:px-3 sm:text-xs">
//                       Active
//                     </span>
//                   </td>

//                   {/* Joined */}
//                   <td className="whitespace-nowrap px-3 py-3 text-gray-600 sm:px-5 sm:py-4">
//                     {user.birthDate || "N/A"}
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td
//                   colSpan="5"
//                   className="px-3 py-10 text-center text-sm text-gray-500"
//                 >
//                   No users found matching "{searchTerm}"
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>

//       {/* Pagination */}
//       <div className="overflow-x-auto">
//         <div className="min-w-0">
//           <Pagination
//             currentPage={currentPage}
//             totalPages={totalPages}
//             totalItems={filteredUsers.length}
//             itemsPerPage={usersPerPage}
//             onPageChange={handlePageChange}
//             itemName="users"
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Users;

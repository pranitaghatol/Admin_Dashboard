import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { pageTitles } from "../config/navigation";
import { Menu, User, Settings, LogOut } from "lucide-react";
import { ChevronDown, ChevronUp } from "lucide-react";

const Topbar = ({ showSidebar, setShowSidebar }) => {
  const [isOpen, setIsOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const pageTitle = pageTitles[location.pathname] || "Dashboard";

  return (
    <div className="sticky top-0 z-40 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8 shadow-sm">
      {/* Page Title */}
      <div className="flex items-center gap-4">
        <Menu
          size={24}
          className="cursor-pointer text-gray-700 md:hidden lg:hidden"
          onClick={() => setShowSidebar(!showSidebar)}
        />

        <h1 className="text-xl font-light text-gray-900">{pageTitle}</h1>
      </div>

      {/* Profile Dropdown */}
      <div className="relative">
        {/* Profile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-3 rounded-lg p-2 hover:bg-gray-100"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white">
            AU
          </div>
          <div className="text-left">
            <p className="text-sm font-medium text-gray-800">Admin User</p>
            {/* <p className="text-xs text-gray-500">
              Administrator
            </p> */}
          </div>
          {/* icons */}
          <span className="text-gray-600">
            {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </span>
        </button>

        {/* Dropdown Box */}
        {isOpen && (
          <div className="absolute right-0 top-full z-50 mt-0 w-72 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
            {/* Admin Details */}
            <div className="flex items-center gap-3 border-b border-gray-200 px-3 py-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white">
                AU
              </div>

              <div>
                <p className="text-sm font-medium text-gray-800">Admin User</p>
                <p className="text-xs text-gray-500">admin@gmail.com</p>
              </div>
            </div>

            {/* Dropdown Links */}
            <div className="py-2">
              {/* profile */}
              <button
                onClick={() => {
                  setIsOpen(false);
                  navigate("/profile");
                }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                <User size={18} />
                My Profile
              </button>

              <button
                onClick={() => {
                  setIsOpen(false);
                  navigate("/settings");
                }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
              >
                <Settings size={18} />
                Account Settings
              </button>

              <button
                onClick={() => {
                  alert("Logout comming");
                  setIsOpen(false);
                }}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Topbar;

// import React, { useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import { pageTitles } from "../config/navigation";
// import { Menu, User, Settings, LogOut } from "lucide-react";
// import { ChevronDown, ChevronUp } from "lucide-react";

// const Topbar = ({ showSidebar, setShowSidebar }) => {
//   const [isOpen, setIsOpen] = useState(false);

//   const location = useLocation();
//   const navigate = useNavigate();
//   const pageTitle = pageTitles[location.pathname] || "Dashboard";

//   return (
//     <div className="sticky top-0 z-40 flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8 shadow-sm">
//       {/* Page Title */}
//       <div className="flex items-center gap-4">
//         <Menu
//           size={24}
//           className="cursor-pointer text-gray-700 md:hidden lg:hidden"
//           onClick={() => setShowSidebar(!showSidebar)}
//         />

//         <h1 className="text-xl font-light text-gray-900">{pageTitle}</h1>
//       </div>

//       {/* Profile Dropdown */}
//       <div className="relative">
//         {/* Profile Button */}
//         <button
//           onClick={() => setIsOpen(!isOpen)}
//           className="flex items-center gap-3 rounded-lg p-2 hover:bg-gray-100"
//         >
//           <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 text-white">
//             AU
//           </div>
//           <div className="text-left">
//             <p className="text-sm font-medium text-gray-800">Admin User</p>
//             {/* <p className="text-xs text-gray-500">
//               Administrator
//             </p> */}
//           </div>
//           {/* icons */}
//           <span className="text-gray-600">
//             {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
//           </span>
//         </button>

//         {/* Dropdown Box */}
//         {isOpen && (
//           <div className="absolute right-0 top-full z-50 mt-0 w-72 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
//             {/* Admin Details */}
//             <div className="flex items-center gap-3 border-b border-gray-200 px-3 py-4">
//               <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-white">
//                 AU
//               </div>

//               <div>
//                 <p className="text-sm font-medium text-gray-800">Admin User</p>
//                 <p className="text-xs text-gray-500">admin@gmail.com</p>
//               </div>
//             </div>

//             {/* Dropdown Links */}
//             <div className="py-2">
//               {/* profile */}
//               <button
//                 onClick={() => {
//                   setIsOpen(false);
//                   navigate("/profile");
//                 }}
//                 className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
//               >
//                 <User size={18} />
//                 My Profile
//               </button>

//               <button
//                 onClick={() => {
//                   setIsOpen(false);
//                   navigate("/settings");
//                 }}
//                 className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
//               >
//                 <Settings size={18} />
//                 Account Settings
//               </button>

//               <button
//                 onClick={() => {
//                   alert("Logout comming");
//                   setIsOpen(false);
//                 }}
//                 className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-red-600 hover:bg-red-50 cursor-pointer"
//               >
//                 <LogOut size={18} />
//                 Logout
//               </button>
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Topbar;

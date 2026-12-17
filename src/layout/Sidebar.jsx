import React from "react";
import { NavLink } from "react-router-dom";
import CloseIcon from "@mui/icons-material/Close";

const Sidebar = ({ navigation = [], showSidebar = true, onClose }) => {
  return (
    <div
      className={`fixed left-0 top-0 z-50 min-h-screen w-64 bg-sidebar-bg text-white transform transition-transform duration-300 ease-in-out ${
        showSidebar ? "translate-x-0" : "-translate-x-full"
      } md:translate-x-0`}
    >
      {/* Logo */}
      <div className="flex items-center justify-between border-b border-text-secondary/10 px-6 py-5">
        <h1 className="text-xl font-semibold">
          Admin<span className="font-light text-indigo-400">Hub</span>
        </h1>

        {/* Close Button - Mobile Only */}
        <button
          onClick={onClose}
          className="rounded-md px-2 py-1 text-xl text-gray-300 hover:bg-gray-800 hover:text-white md:hidden"
          aria-label="Close sidebar"
        >
          <CloseIcon />
        </button>
      </div>

      {/* Menu */}
      <div className="mt-10">
        {navigation.map((group) => (
          <div key={group.title}>
            <p className="mb-3 px-4 text-xs font-light uppercase text-gray-400">
              {group.title}
            </p>

            <div className="mb-4 space-y-4">
              {group.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `relative flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition-all duration-200 ${
                      isActive
                        ? "bg-indigo-600 text-white"
                        : "text-gray-300 hover:bg-gray-800"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive && (
                        <div className="absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-r-full bg-indigo-500"></div>
                      )}

                      <item.icon size={20} />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;

// import React from "react";
// import { NavLink } from "react-router-dom";
// import CloseIcon from "@mui/icons-material/Close";

// const Sidebar = ({ navigation = [], showSidebar = true, onClose }) => {
//   return (
//     <div
//       className={`fixed left-0 top-0 z-50 min-h-screen w-64 bg-sidebar-bg text-white transform transition-transform duration-300 ease-in-out ${
//         showSidebar ? "translate-x-0" : "-translate-x-full"
//       } md:translate-x-0`}
//     >
//       {/* Logo */}
//       <div className="flex items-center justify-between border-b border-text-secondary/10 px-6 py-5">
//         <h1 className="text-xl font-semibold">
//           Admin<span className="font-light text-indigo-400">Hub</span>
//         </h1>

//         {/* Close Button - Mobile Only */}
//         <button
//           onClick={onClose}
//           className="rounded-md px-2 py-1 text-xl text-gray-300 hover:bg-gray-800 hover:text-white md:hidden"
//           aria-label="Close sidebar"
//         >
//           <CloseIcon />
//         </button>
//       </div>

//       {/* Menu */}
//       <div className="mt-10">
//         {navigation.map((group) => (
//           <div key={group.title}>
//             <p className="mb-3 px-4 text-xs font-light uppercase text-gray-400">
//               {group.title}
//             </p>

//             <div className="mb-4 space-y-4">
//               {group.items.map((item) => (
//                 <NavLink
//                   key={item.path}
//                   to={item.path}
//                   onClick={onClose}
//                   className={({ isActive }) =>
//                     `relative flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition-all duration-200 ${
//                       isActive
//                         ? "bg-indigo-600 text-white"
//                         : "text-gray-300 hover:bg-gray-800"
//                     }`
//                   }
//                 >
//                   {({ isActive }) => (
//                     <>
//                       {isActive && (
//                         <div className="absolute left-0 top-1/2 h-8 w-1 -translate-y-1/2 rounded-r-full bg-indigo-500"></div>
//                       )}

//                       <item.icon size={20} />
//                       <span>{item.label}</span>
//                     </>
//                   )}
//                 </NavLink>
//               ))}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Sidebar;

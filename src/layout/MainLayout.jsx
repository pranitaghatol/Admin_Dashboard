import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { navigation } from "../config/navigation";

const MainLayout = () => {
  const [showSidebar, setShowSidebar] = useState(false);

  const closeSidebar = () => {
    setShowSidebar(false);
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile Overlay */}
      {showSidebar && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <Sidebar
        navigation={navigation}
        showSidebar={showSidebar}
        onClose={closeSidebar}
      />

      {/* Right Area */}
      <div className="min-h-screen md:ml-64">
        {/* Topbar */}
        <Topbar showSidebar={showSidebar} setShowSidebar={setShowSidebar} />

        {/* Main Content */}
        <main className="p-4 sm:p-6 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;

// import React, { useState } from "react";
// import { Outlet } from "react-router-dom";
// import Sidebar from "./Sidebar";
// import Topbar from "./Topbar";
// import { navigation } from "../config/navigation";

// const MainLayout = () => {
//   const [showSidebar, setShowSidebar] = useState(false);

//   const closeSidebar = () => {
//     setShowSidebar(false);
//   };

//   return (
//     <div className="min-h-screen bg-bg">
//       {/* Mobile Overlay */}
//       {showSidebar && (
//         <div
//           className="fixed inset-0 z-40 bg-black/50 md:hidden"
//           onClick={closeSidebar}
//         />
//       )}

//       {/* Sidebar */}
//       <Sidebar
//         navigation={navigation}
//         showSidebar={showSidebar}
//         onClose={closeSidebar}
//       />

//       {/* Right Area */}
//       <div className="min-h-screen md:ml-64">
//         {/* Topbar */}
//         <Topbar showSidebar={showSidebar} setShowSidebar={setShowSidebar} />

//         {/* Main Content */}
//         <main className="p-4 sm:p-6 md:p-8">
//           <Outlet />
//         </main>
//       </div>
//     </div>
//   );
// };

// export default MainLayout;

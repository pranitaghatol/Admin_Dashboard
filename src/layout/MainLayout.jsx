import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import { navigation } from "../config/navigation";

const MainLayout = () => {
  const [showSidebar, setShowSidebar] = useState(true);

  return (
    <div className="min-h-screen bg-bg">
      {/* Mobile Overlay */}
      {showSidebar && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setShowSidebar(false)}
        ></div>
      )}

      {/* Sidebar */}
      <Sidebar showSidebar={showSidebar} navigation={navigation} />

      {/* Right Area */}
      <div className="md:ml-64 min-h-screen">
        {/* Topbar */}
        <Topbar showSidebar={showSidebar} setShowSidebar={setShowSidebar} />

        {/* Main Content */}
        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;

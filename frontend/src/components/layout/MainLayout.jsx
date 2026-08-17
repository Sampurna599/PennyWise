

import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

function MainLayout() {
  return (
    <div
      className="
        min-h-screen
        bg-[#F7F8FC]
        dark:bg-[#0F1535]
        transition-colors
        duration-300
      "
    >

      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Main Application Area */}

      <div
        className="
          ml-64
          min-h-screen
          flex
          flex-col
          bg-[#F7F8FC]
          dark:bg-[#0F1535]
          transition-colors
          duration-300
        "
      >

        {/* Navbar */}

        <Navbar />

        {/* Page Content */}

        <main
          className="
            flex-1
            px-6
            py-8
            lg:px-10
            bg-[#F7F8FC]
            dark:bg-[#0F1535]
            transition-colors
            duration-300
          "
        >
          <Outlet />
        </main>

        {/* Footer */}

        <Footer />

      </div>

    </div>
  );
}

export default MainLayout;

import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

function MainLayout() {
  return (
    <div className="min-h-screen bg-[#F7F8FC]">

      {/* Fixed Sidebar */}
      <Sidebar />

      {/* Main Application Area */}
      <div className="ml-64 min-h-screen flex flex-col">

        {/* Sticky Navbar */}
        <div className="sticky top-0 z-40">
          <Navbar />
        </div>

        {/* Dashboard Content */}
        <main className="flex-1 px-6 py-8 lg:px-10">
          <Outlet />
        </main>

        {/* Footer */}
        <Footer />

      </div>

    </div>
  );
}

export default MainLayout;
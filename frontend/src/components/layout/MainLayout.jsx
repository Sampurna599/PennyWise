import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

function MainLayout() {
  return (
    <div className="flex min-h-screen bg-[var(--background)]">

      {/* Sidebar */}

      <Sidebar />

      {/* Main Section */}

      <div className="flex flex-col flex-1 min-w-0">

        {/* Navbar */}

        <Navbar />

        {/* Page Content */}

        <main className="flex-1 p-8 overflow-auto">

          <Outlet />

        </main>

        {/* Footer */}

        <Footer />

      </div>

    </div>
  );
}

export default MainLayout;
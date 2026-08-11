import {
  Search,
  Bell,
  Moon,
} from "lucide-react";

function Navbar() {
  return (
<header className="sticky top-0 z-40 h-20 bg-[#F7F8FC] border-b border-gray-200 flex items-center justify-between px-6 lg:px-8">
      {/* Search */}

      <div className="flex items-center gap-3 bg-white rounded-2xl px-4 py-2.5 w-80 shadow-sm border border-gray-100">

        <Search
          size={18}
          className="text-gray-400"
        />

        <input
          type="text"
          placeholder="Search PennyWise..."
          className="bg-transparent outline-none w-full text-sm"
        />

      </div>

      {/* Right Side */}

      <div className="flex items-center gap-5">

        {/* Dark Mode */}

        <button
          className="p-2 rounded-xl hover:bg-gray-100 transition"
          aria-label="Toggle dark mode"
        >
          <Moon size={20} />
        </button>

        {/* Notifications */}

        <button
          className="relative p-2 rounded-xl hover:bg-gray-100 transition"
          aria-label="Notifications"
        >
          <Bell size={20} />

          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* User */}

        <div className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
            <span className="text-gray-600 font-semibold">
              U
            </span>
          </div>

          <div className="hidden md:block">

            <p className="text-sm font-semibold text-gray-800">
              Welcome!
            </p>

            <p className="text-xs text-gray-500">
              PennyWise User
            </p>

          </div>

        </div>

      </div>

    </header>
  );
}

export default Navbar;
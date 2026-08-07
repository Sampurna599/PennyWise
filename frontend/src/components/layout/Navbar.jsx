import {
  Bell,
  Search,
  Moon,
} from "lucide-react";

function Navbar() {
  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-8">

      {/* Search */}

      <div className="flex items-center gap-3 bg-gray-100 rounded-xl px-4 py-2 w-80">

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
            👤
          </div>

          <div className="hidden md:block">

            <p className="text-sm font-semibold">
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
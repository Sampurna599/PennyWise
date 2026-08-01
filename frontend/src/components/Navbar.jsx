import { Bell, Search, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-white px-6 py-4 shadow-md">
      <h1 className="text-2xl font-bold text-blue-600">
        PennyWise
      </h1>

      <div className="flex items-center gap-4">
        <div className="relative">
          <Search
            size={18}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search expenses..."
            className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <Bell className="cursor-pointer text-gray-600" />

        <UserCircle size={35} className="cursor-pointer text-blue-600" />
      </div>
    </nav>
  );
}

export default Navbar;
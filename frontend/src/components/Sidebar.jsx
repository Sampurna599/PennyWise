import {
  LayoutDashboard,
  Wallet,
  BarChart3,
  Receipt,
  Upload,
  Settings,
  LogOut,
} from "lucide-react";

function Sidebar() {
  const menuItems = [
    {
      icon: <LayoutDashboard size={20} />,
      title: "Dashboard",
    },
    {
      icon: <Wallet size={20} />,
      title: "Expenses",
    },
    {
      icon: <BarChart3 size={20} />,
      title: "Reports",
    },
    {
      icon: <Receipt size={20} />,
      title: "Bills",
    },
    {
      icon: <Upload size={20} />,
      title: "Upload Bill",
    },
    {
      icon: <Settings size={20} />,
      title: "Settings",
    },
  ];

  return (
    <aside className="w-64 min-h-screen bg-gradient-to-b from-blue-600 to-blue-800 text-white shadow-xl flex flex-col">

      {/* Logo */}
      <div className="flex items-center justify-center h-20 border-b border-blue-500">
        <h1 className="text-3xl font-bold tracking-wide">
          PennyWise
        </h1>
      </div>

      {/* Menu */}
      <nav className="flex-1 mt-6">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className="w-full flex items-center gap-4 px-6 py-4 hover:bg-blue-700 transition duration-300"
          >
            {item.icon}
            <span className="text-lg">{item.title}</span>
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className="p-5 border-t border-blue-500">
        <button className="flex items-center gap-3 w-full bg-red-500 hover:bg-red-600 px-4 py-3 rounded-lg transition">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
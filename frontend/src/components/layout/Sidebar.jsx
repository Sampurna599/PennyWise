
import {
  LayoutDashboard,
  Wallet,
  BarChart3,
  ReceiptText,
  User,
  Settings,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import logo from "../../assets/logo.png";

function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "Expenses",
      path: "/expenses",
      icon: Wallet,
    },
    {
      name: "Reports",
      path: "/reports",
      icon: BarChart3,
    },
    {
      name: "Bills",
      path: "/bills",
      icon: ReceiptText,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: User,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="w-72 min-h-screen bg-gradient-to-b from-[#5B4CF0] via-[#6C5CE7] to-[#7C4DFF] text-white flex flex-col justify-between shadow-2xl">

      {/* Logo Section */}
      <div>

        <div className="flex items-center gap-3 px-6 py-8">

          <img
            src={logo}
            alt="PennyWise Logo"
            className="w-14 h-14 object-contain rounded-xl"
          />

          <div>

            <h1 className="text-2xl font-bold tracking-wide">
              PennyWise
            </h1>

            <p className="text-sm text-purple-200">
              Smart Finance
            </p>

          </div>

        </div>

        {/* Navigation */}

        <nav className="mt-4 px-4 flex flex-col gap-2">

          {menuItems.map((item) => {

            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-4 px-5 py-3 rounded-2xl transition-all duration-300 ${
                    isActive
                      ? "bg-white text-[#5B4CF0] shadow-lg"
                      : "text-white hover:bg-white/15"
                  }`
                }
              >
                <Icon size={22} />

                <span className="font-medium">
                  {item.name}
                </span>

              </NavLink>
            );

          })}

        </nav>

      </div>

      {/* Penny Tip */}

      <div className="p-5">

        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/10">

          <div className="text-3xl mb-3">
            💡
          </div>

          <h3 className="font-bold text-lg">
            Penny's Tip
          </h3>

          <p className="text-sm text-purple-100 mt-2 leading-6">
            Save a little every day.
            Tiny habits today become financial freedom tomorrow.
          </p>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;
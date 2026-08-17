import {
LayoutDashboard,
Wallet,
BarChart3,
ReceiptText,
User,
Settings,
Lightbulb,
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

return ( <aside
   className="
     fixed
     left-0
     top-0
     z-50
     h-screen
     w-64
     bg-[#5B4CF0]
     dark:bg-[#11183F]
     text-white
     flex
     flex-col
     justify-between
     overflow-hidden
     transition-colors
     duration-300
   "
 >


  {/* Logo Section */}

  <div>

    <div className="flex items-center gap-3 px-6 py-5">

      <img
        src={logo}
        alt="PennyWise Logo"
        className="w-14 h-14 object-contain rounded-xl"
      />

      <div>

        <h1
          className="
            text-2xl
            font-bold
            tracking-wide
            text-white
            dark:text-[#A78BFA]
            transition-colors
            duration-300
          "
        >
          PennyWise
        </h1>

        <p
          className="
            text-sm
            text-purple-200
            dark:text-[#C4B5FD]
          "
        >
          Smart Finance
        </p>

      </div>

    </div>


    {/* Navigation */}

    <nav className="mt-2 px-4 flex flex-col gap-1.5">

      {menuItems.map((item) => {

        const Icon = item.icon;

        return (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-4 px-5 py-2.5 rounded-2xl transition-all duration-300 ${
                isActive
                  ? "bg-white text-[#5B4CF0] dark:bg-[#A78BFA] dark:text-[#11183F] shadow-lg"
                  : "text-white dark:text-[#A78BFA] hover:bg-white/15 dark:hover:bg-[#182152]"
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


  {/* Penny's Tip */}

  <div className="p-5">

    <div
      className="
        bg-white/10
        dark:bg-[#182152]
        backdrop-blur-md
        rounded-3xl
        p-4
        border
        border-white/10
        dark:border-[#283267]
        transition-colors
        duration-300
      "
    >

      <div
        className="
          w-10
          h-10
          rounded-xl
          bg-white/15
          dark:bg-[#11183F]
          flex
          items-center
          justify-center
          mb-3
        "
      >
        <Lightbulb size={20} />
      </div>

      <h3
        className="
          font-bold
          text-lg
          text-white
          dark:text-[#A78BFA]
        "
      >
        Penny's Tip
      </h3>

      <p
        className="
          text-sm
          text-purple-100
          dark:text-[#AEB5D6]
          mt-2
          leading-5
        "
      >
        Save a little every day.
        Tiny habits today become financial freedom tomorrow.
      </p>

    </div>

  </div>

</aside>


);
}

export default Sidebar;

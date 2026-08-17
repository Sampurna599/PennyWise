import {
Search,
Bell,
Moon,
Sun,
} from "lucide-react";

import { useTheme } from "../../context/ThemeContext";

function Navbar() {
const { darkMode, toggleDarkMode } = useTheme();

return ( <header
   className="
     sticky
     top-0
     z-40
     h-20
     flex
     items-center
     justify-between
     px-6
     lg:px-8
     bg-[#F7F8FC]
     dark:bg-[#0F1535]
     text-gray-800
     dark:text-white
     transition-colors
     duration-300
   "
 >


  {/* Search */}

  <div
    className="
      flex
      items-center
      gap-3
      bg-white
      dark:bg-[#182152]
      rounded-2xl
      px-4
      py-2.5
      w-80
      shadow-sm
    "
  >

    <Search
      size={18}
      className="text-black dark:text-white"
    />

    <input
      type="text"
      placeholder="Search PennyWise..."
      className="
        bg-transparent
        outline-none
        w-full
        text-sm
        text-gray-700
        dark:text-white
        placeholder-gray-400
        dark:placeholder-gray-400
      "
    />

  </div>


  {/* Right Side */}

  <div className="flex items-center gap-5">

    {/* Dark Mode */}

    <button
      onClick={toggleDarkMode}
      className="
        p-2
        rounded-xl
        hover:bg-gray-200
        dark:hover:bg-white/10
        transition
      "
      aria-label="Toggle dark mode"
    >
      {darkMode ? (
        <Sun
          size={20}
          className="text-white"
        />
      ) : (
        <Moon
          size={20}
          className="text-black"
        />
      )}
    </button>


    {/* Notifications */}

    <button
      className="
        relative
        p-2
        rounded-xl
        hover:bg-gray-200
        dark:hover:bg-white/10
        transition
      "
      aria-label="Notifications"
    >

      <Bell
        size={20}
        className="text-black dark:text-white"
      />

      <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />

    </button>


    {/* User */}

    <div className="flex items-center gap-3">

      <div
        className="
          w-10
          h-10
          rounded-full
          bg-purple-100
          dark:bg-[#182152]
          flex
          items-center
          justify-center
        "
      >
        <span className="text-gray-700 dark:text-white font-semibold">
          U
        </span>
      </div>

      <div className="hidden md:block">

        <p className="text-sm font-semibold text-gray-800 dark:text-white">
          Welcome!
        </p>

        <p className="text-xs text-gray-500 dark:text-gray-400">
          PennyWise User
        </p>

      </div>

    </div>

  </div>

</header>


);
}

export default Navbar;

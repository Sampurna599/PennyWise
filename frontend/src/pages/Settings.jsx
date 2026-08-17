import { useState } from "react";
import {
Moon,
Sun,
Bell,
Shield,
Palette,
User,
ChevronRight,
} from "lucide-react";

import { useTheme } from "../context/ThemeContext";

function Settings() {
const { darkMode, toggleDarkMode } = useTheme();

const [notifications, setNotifications] = useState(true);
const [expenseReminders, setExpenseReminders] = useState(true);

return ( <main className="p-6">

```
  {/* ================= HEADER ================= */}

  <div className="mb-8 text-center">

    <h1
      className="
        text-3xl
        font-bold
        text-gray-800
        dark:text-[#A78BFA]
        transition-colors
        duration-300
      "
    >
      Settings
    </h1>

    <p
      className="
        mt-2
        text-gray-500
        dark:text-[#C4B5FD]
        transition-colors
        duration-300
      "
    >
      Customize your PennyWise experience.
    </p>

  </div>


  <div className="max-w-4xl mx-auto space-y-6">

    {/* ================= APPEARANCE ================= */}

    <section className="bg-white dark:bg-[#182152] rounded-2xl border border-gray-100 dark:border-[#283267] shadow-sm">

      <div className="p-6 border-b border-gray-100 dark:border-[#283267]">

        <div className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-[#11183F] flex items-center justify-center">

            <Palette
              size={20}
              className="text-[#6D5DFC] dark:text-[#A78BFA]"
            />

          </div>

          <div>

            <h2
              className="
                text-lg
                font-semibold
                text-gray-800
                dark:text-[#A78BFA]
                transition-colors
                duration-300
              "
            >
              Appearance
            </h2>

            <p
              className="
                text-sm
                text-gray-500
                dark:text-[#C4B5FD]
                transition-colors
                duration-300
              "
            >
              Choose how PennyWise looks.
            </p>

          </div>

        </div>

      </div>


      <div className="p-6">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-4">

            <div className="w-10 h-10 rounded-xl bg-gray-100 dark:bg-[#11183F] flex items-center justify-center">

              {darkMode ? (
                <Moon
                  size={20}
                  className="text-[#A78BFA]"
                />
              ) : (
                <Sun
                  size={20}
                  className="text-amber-500"
                />
              )}

            </div>


            <div>

              <h3
                className="
                  font-medium
                  text-gray-800
                  dark:text-[#A78BFA]
                  transition-colors
                  duration-300
                "
              >
                Dark mode
              </h3>

              <p
                className="
                  text-sm
                  text-gray-500
                  dark:text-[#C4B5FD]
                  transition-colors
                  duration-300
                "
              >
                {darkMode
                  ? "Neon dark theme is enabled."
                  : "Use the light PennyWise theme."}
              </p>

            </div>

          </div>


          {/* Dark Mode Toggle */}

          <button
            type="button"
            onClick={toggleDarkMode}
            className={`relative w-12 h-7 rounded-full transition-colors duration-200 ${
              darkMode
                ? "bg-[#8B5CF6]"
                : "bg-gray-300"
            }`}
            aria-label="Toggle dark mode"
          >

            <span
              className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-200 ${
                darkMode
                  ? "translate-x-5"
                  : "translate-x-0"
              }`}
            />

          </button>

        </div>

      </div>

    </section>


    {/* ================= NOTIFICATIONS ================= */}

    <section className="bg-white dark:bg-[#182152] rounded-2xl border border-gray-100 dark:border-[#283267] shadow-sm">

      <div className="p-6 border-b border-gray-100 dark:border-[#283267]">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-[#11183F] flex items-center justify-center">

              <Bell
                size={20}
                className="text-blue-500 dark:text-[#22D3EE]"
              />

            </div>


            <div>

              <h2
                className="
                  text-lg
                  font-semibold
                  text-gray-800
                  dark:text-[#A78BFA]
                  transition-colors
                  duration-300
                "
              >
                Notifications
              </h2>

              <p
                className="
                  text-sm
                  text-gray-500
                  dark:text-[#C4B5FD]
                  transition-colors
                  duration-300
                "
              >
                Manage your PennyWise notifications.
              </p>

            </div>

          </div>


          {/* Master Notifications Toggle */}

          <button
            type="button"
            onClick={() =>
              setNotifications(!notifications)
            }
            className={`relative w-12 h-7 rounded-full transition-colors duration-200 ${
              notifications
                ? "bg-[#5B4CF0]"
                : "bg-gray-300"
            }`}
            aria-label="Toggle notifications"
          >

            <span
              className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-200 ${
                notifications
                  ? "translate-x-5"
                  : "translate-x-0"
              }`}
            />

          </button>

        </div>

      </div>


      {/* Expense Reminder */}

      <div className="p-6">

        <div
          className={`flex items-center justify-between transition-opacity ${
            !notifications
              ? "opacity-50"
              : ""
          }`}
        >

          <div>

            <h3
              className="
                font-medium
                text-gray-800
                dark:text-[#A78BFA]
                transition-colors
                duration-300
              "
            >
              Expense reminders
            </h3>

            <p
              className="
                text-sm
                text-gray-500
                dark:text-[#C4B5FD]
                mt-1
                transition-colors
                duration-300
              "
            >
              Get reminders about your spending.
            </p>

          </div>


          {/* Expense Reminder Toggle */}

          <button
            type="button"
            disabled={!notifications}
            onClick={() =>
              setExpenseReminders(!expenseReminders)
            }
            className={`relative w-12 h-7 rounded-full transition-colors duration-200 ${
              !notifications
                ? "bg-gray-200 dark:bg-[#11183F] cursor-not-allowed"
                : expenseReminders
                ? "bg-[#5B4CF0]"
                : "bg-gray-300"
            }`}
            aria-label="Toggle expense reminders"
          >

            <span
              className={`absolute top-1 left-1 w-5 h-5 rounded-full bg-white shadow-md transition-transform duration-200 ${
                notifications && expenseReminders
                  ? "translate-x-5"
                  : "translate-x-0"
              }`}
            />

          </button>

        </div>

      </div>

    </section>


    {/* ================= ACCOUNT ================= */}

    <section className="bg-white dark:bg-[#182152] rounded-2xl border border-gray-100 dark:border-[#283267] shadow-sm">

      <div className="p-6 border-b border-gray-100 dark:border-[#283267]">

        <div className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-xl bg-green-50 dark:bg-[#11183F] flex items-center justify-center">

            <User
              size={20}
              className="text-green-500 dark:text-[#A78BFA]"
            />

          </div>


          <div>

            <h2
              className="
                text-lg
                font-semibold
                text-gray-800
                dark:text-[#A78BFA]
                transition-colors
                duration-300
              "
            >
              Account
            </h2>

            <p
              className="
                text-sm
                text-gray-500
                dark:text-[#C4B5FD]
                transition-colors
                duration-300
              "
            >
              Manage your account information.
            </p>

          </div>

        </div>

      </div>


      <div className="divide-y divide-gray-100 dark:divide-[#283267]">

        {/* Profile */}

        <button
          type="button"
          className="
            w-full
            p-6
            flex
            items-center
            justify-between

            hover:bg-gray-50
            dark:hover:bg-[#11183F]

            transition
          "
        >

          <div className="text-left">

            <h3
              className="
                font-medium
                text-gray-800
                dark:text-[#A78BFA]
                transition-colors
                duration-300
              "
            >
              Profile
            </h3>

            <p
              className="
                text-sm
                text-gray-500
                dark:text-[#C4B5FD]
                mt-1
                transition-colors
                duration-300
              "
            >
              Update your personal information.
            </p>

          </div>


          <ChevronRight
            size={20}
            className="text-gray-400 dark:text-[#A78BFA]"
          />

        </button>


        {/* Security */}

        <button
          type="button"
          className="
            w-full
            p-6
            flex
            items-center
            justify-between

            hover:bg-gray-50
            dark:hover:bg-[#11183F]

            transition
          "
        >

          <div className="text-left">

            <h3
              className="
                font-medium
                text-gray-800
                dark:text-[#A78BFA]
                transition-colors
                duration-300
              "
            >
              Security
            </h3>

            <p
              className="
                text-sm
                text-gray-500
                dark:text-[#C4B5FD]
                mt-1
                transition-colors
                duration-300
              "
            >
              Manage your password and security.
            </p>

          </div>


          <Shield
            size={20}
            className="text-gray-400 dark:text-[#A78BFA]"
          />

        </button>

      </div>

    </section>

  </div>

</main>


);
}

export default Settings;

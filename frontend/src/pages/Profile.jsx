import { useState } from "react";
import {
User,
Mail,
Phone,
Calendar,
Camera,
Save,
} from "lucide-react";

function Profile() {
const [profile, setProfile] = useState({
name: "Sampurna",
email: "[you@example.com](mailto:you@example.com)",
phone: "",
dateOfBirth: "",
});

const [saved, setSaved] = useState(false);

const handleChange = (e) => {
const { name, value } = e.target;


setProfile((prev) => ({
  ...prev,
  [name]: value,
}));

setSaved(false);


};

const handleSubmit = (e) => {
e.preventDefault();


setSaved(true);


};

return ( <main className="p-6">


  {/* ================= PAGE HEADER ================= */}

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
      Profile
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
      Manage your personal information.
    </p>

  </div>


  <div className="max-w-4xl mx-auto">

    {/* ================= PROFILE CARD ================= */}

    <section
      className="
        bg-white
        dark:bg-[#182152]

        rounded-2xl

        border
        border-gray-100
        dark:border-[#283267]

        shadow-sm
        dark:shadow-[0_4px_20px_rgba(0,0,0,0.15)]

        overflow-hidden

        transition-colors
        duration-300
      "
    >

      {/* ================= PROFILE HEADER ================= */}

      <div
        className="
          bg-gradient-to-r
          from-[#5B4CF0]
          to-[#7C4DFF]

          dark:from-[#11183F]
          dark:to-[#182152]

          px-6
          py-8

          transition-colors
          duration-300
        "
      >

        <div className="flex flex-col sm:flex-row items-center gap-5">

          {/* ================= AVATAR ================= */}

          <div className="relative">

            <div
              className="
                w-24
                h-24
                rounded-full

                bg-white
                dark:bg-[#182152]

                flex
                items-center
                justify-center

                shadow-lg
                dark:shadow-[0_4px_20px_rgba(0,0,0,0.25)]

                border
                border-transparent
                dark:border-[#3B4785]

                transition-colors
                duration-300
              "
            >

              <User
                size={42}
                className="
                  text-[#5B4CF0]
                  dark:text-[#A78BFA]

                  transition-colors
                  duration-300
                "
              />

            </div>


            <button
              type="button"
              className="
                absolute
                bottom-0
                right-0

                w-9
                h-9
                rounded-full

                bg-white
                dark:bg-[#182152]

                text-[#5B4CF0]
                dark:text-[#A78BFA]

                flex
                items-center
                justify-center

                shadow-md

                border
                border-transparent
                dark:border-[#3B4785]

                hover:bg-gray-50
                dark:hover:bg-[#11183F]

                transition-colors
                duration-300
              "
              aria-label="Change profile picture"
            >
              <Camera size={17} />
            </button>

          </div>


          {/* ================= USER INFO ================= */}

          <div className="text-center sm:text-left">

            <h2
              className="
                text-2xl
                font-bold

                text-white
                dark:text-[#A78BFA]

                transition-colors
                duration-300
              "
            >
              {profile.name || "Your Name"}
            </h2>

            <p
              className="
                mt-1

                text-purple-100
                dark:text-[#C4B5FD]

                transition-colors
                duration-300
              "
            >
              {profile.email || "your@email.com"}
            </p>

          </div>

        </div>

      </div>


      {/* ================= FORM ================= */}

      <form
        onSubmit={handleSubmit}
        className="p-6 sm:p-8"
      >

        {/* ================= FORM HEADER ================= */}

        <div className="mb-6">

          <h3
            className="
              text-lg
              font-semibold

              text-gray-800
              dark:text-[#A78BFA]

              transition-colors
              duration-300
            "
          >
            Personal Information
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
            Update the information associated with your account.
          </p>

        </div>


        {/* ================= FORM FIELDS ================= */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* ================= FULL NAME ================= */}

          <div>

            <label
              className="
                block
                text-sm
                font-medium

                text-gray-700
                dark:text-[#A78BFA]

                mb-2

                transition-colors
                duration-300
              "
            >
              Full name
            </label>

            <div className="relative">

              <User
                size={18}
                className="
                  absolute
                  left-4
                  top-1/2
                  -translate-y-1/2

                  text-gray-400
                  dark:text-[#A78BFA]

                  pointer-events-none

                  transition-colors
                  duration-300
                "
              />

              <input
                type="text"
                name="name"
                value={profile.name}
                onChange={handleChange}
                placeholder="Enter your name"
                className="
                  w-full
                  h-12

                  pl-11
                  pr-4

                  rounded-xl

                  border
                  border-gray-200
                  dark:border-[#3B4785]

                  bg-gray-50
                  dark:bg-[#11183F]

                  text-gray-800
                  dark:text-[#A78BFA]

                  placeholder-gray-400
                  dark:placeholder:text-[#7F88B8]

                  outline-none

                  transition-colors
                  duration-300

                  focus:bg-white
                  dark:focus:bg-[#11183F]

                  focus:border-[#6D5DFC]
                  dark:focus:border-[#A78BFA]

                  focus:ring-4
                  focus:ring-[#6D5DFC]/10
                  dark:focus:ring-[#A78BFA]/10
                "
              />

            </div>

          </div>


          {/* ================= EMAIL ================= */}

          <div>

            <label
              className="
                block
                text-sm
                font-medium

                text-gray-700
                dark:text-[#A78BFA]

                mb-2

                transition-colors
                duration-300
              "
            >
              Email address
            </label>

            <div className="relative">

              <Mail
                size={18}
                className="
                  absolute
                  left-4
                  top-1/2
                  -translate-y-1/2

                  text-gray-400
                  dark:text-[#A78BFA]

                  pointer-events-none

                  transition-colors
                  duration-300
                "
              />

              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="
                  w-full
                  h-12

                  pl-11
                  pr-4

                  rounded-xl

                  border
                  border-gray-200
                  dark:border-[#3B4785]

                  bg-gray-50
                  dark:bg-[#11183F]

                  text-gray-800
                  dark:text-[#A78BFA]

                  placeholder-gray-400
                  dark:placeholder:text-[#7F88B8]

                  outline-none

                  transition-colors
                  duration-300

                  focus:bg-white
                  dark:focus:bg-[#11183F]

                  focus:border-[#6D5DFC]
                  dark:focus:border-[#A78BFA]

                  focus:ring-4
                  focus:ring-[#6D5DFC]/10
                  dark:focus:ring-[#A78BFA]/10
                "
              />

            </div>

          </div>


          {/* ================= PHONE ================= */}

          <div>

            <label
              className="
                block
                text-sm
                font-medium

                text-gray-700
                dark:text-[#A78BFA]

                mb-2

                transition-colors
                duration-300
              "
            >
              Phone number
            </label>

            <div className="relative">

              <Phone
                size={18}
                className="
                  absolute
                  left-4
                  top-1/2
                  -translate-y-1/2

                  text-gray-400
                  dark:text-[#A78BFA]

                  pointer-events-none

                  transition-colors
                  duration-300
                "
              />

              <input
                type="tel"
                name="phone"
                value={profile.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className="
                  w-full
                  h-12

                  pl-11
                  pr-4

                  rounded-xl

                  border
                  border-gray-200
                  dark:border-[#3B4785]

                  bg-gray-50
                  dark:bg-[#11183F]

                  text-gray-800
                  dark:text-[#A78BFA]

                  placeholder-gray-400
                  dark:placeholder:text-[#7F88B8]

                  outline-none

                  transition-colors
                  duration-300

                  focus:bg-white
                  dark:focus:bg-[#11183F]

                  focus:border-[#6D5DFC]
                  dark:focus:border-[#A78BFA]

                  focus:ring-4
                  focus:ring-[#6D5DFC]/10
                  dark:focus:ring-[#A78BFA]/10
                "
              />

            </div>

          </div>


          {/* ================= DATE OF BIRTH ================= */}

          <div>

            <label
              className="
                block
                text-sm
                font-medium

                text-gray-700
                dark:text-[#A78BFA]

                mb-2

                transition-colors
                duration-300
              "
            >
              Date of birth
            </label>

            <div className="relative">

              <Calendar
                size={18}
                className="
                  absolute
                  left-4
                  top-1/2
                  -translate-y-1/2

                  text-gray-400
                  dark:text-[#A78BFA]

                  pointer-events-none

                  transition-colors
                  duration-300
                "
              />

              <input
                type="date"
                name="dateOfBirth"
                value={profile.dateOfBirth}
                onChange={handleChange}
                className="
                  w-full
                  h-12

                  pl-11
                  pr-4

                  rounded-xl

                  border
                  border-gray-200
                  dark:border-[#3B4785]

                  bg-gray-50
                  dark:bg-[#11183F]

                  text-gray-800
                  dark:text-[#A78BFA]

                  outline-none

                  transition-colors
                  duration-300

                  focus:bg-white
                  dark:focus:bg-[#11183F]

                  focus:border-[#6D5DFC]
                  dark:focus:border-[#A78BFA]

                  focus:ring-4
                  focus:ring-[#6D5DFC]/10
                  dark:focus:ring-[#A78BFA]/10
                "
              />

            </div>

          </div>

        </div>


        {/* ================= SAVE SECTION ================= */}

        <div
          className="
            flex
            flex-col
            sm:flex-row
            items-center
            justify-end
            gap-4

            mt-8
            pt-6

            border-t
            border-gray-100
            dark:border-[#283267]

            transition-colors
            duration-300
          "
        >

          {saved && (
            <p
              className="
                text-sm
                font-medium

                text-green-600
                dark:text-[#A78BFA]

                transition-colors
                duration-300
              "
            >
              Profile updated successfully.
            </p>
          )}


          <button
            type="submit"
            className="
              flex
              items-center
              justify-center
              gap-2

              px-6
              py-3

              rounded-xl

              bg-[#5B4CF0]
              text-white

              dark:bg-[#A78BFA]
              dark:text-[#11183F]

              font-semibold

              hover:bg-[#4B3DE0]
              dark:hover:bg-[#C4B5FD]

              transition-colors
              duration-300

              shadow-sm
              dark:shadow-[0_4px_15px_rgba(167,139,250,0.20)]
            "
          >
            <Save size={18} />
            Save changes
          </button>

        </div>

      </form>

    </section>

  </div>

</main>


);
}

export default Profile;

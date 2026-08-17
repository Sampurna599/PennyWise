import UploadBill from "../components/bills/UploadBill";

function Bills() {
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
      Bills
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
      Upload and manage your bills in one place.
    </p>

  </div>


  {/* ================= UPLOAD BILL ================= */}

  <div className="mb-6">
    <UploadBill />
  </div>


  {/* ================= BILL HISTORY ================= */}

  <div
    className="
      bg-white
      dark:bg-[#182152]

      rounded-2xl

      shadow-sm
      dark:shadow-[0_4px_20px_rgba(0,0,0,0.15)]

      border
      border-gray-100
      dark:border-[#283267]

      p-6

      transition-colors
      duration-300
    "
  >

    <h2
      className="
        text-xl
        font-semibold

        text-gray-800
        dark:text-[#A78BFA]

        transition-colors
        duration-300
      "
    >
      Bill History
    </h2>

    <p
      className="
        mt-1
        text-sm

        text-gray-500
        dark:text-[#C4B5FD]

        transition-colors
        duration-300
      "
    >
      Your uploaded bills will appear here.
    </p>


    {/* ================= EMPTY STATE ================= */}

    <div
      className="
        mt-8
        py-10
        text-center

        border-2
        border-dashed

        border-gray-200
        dark:border-[#3B4785]

        rounded-xl

        transition-colors
        duration-300
      "
    >

      <p
        className="
          text-gray-500
          dark:text-[#A78BFA]
        "
      >
        No bills uploaded yet.
      </p>

      <p
        className="
          text-sm

          text-gray-400
          dark:text-[#C4B5FD]

          mt-1
        "
      >
        Upload your first bill to see it here.
      </p>

    </div>

  </div>

</main>


);
}

export default Bills;

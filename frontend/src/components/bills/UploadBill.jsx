import { useState } from "react";
import { Upload, FileText, X } from "lucide-react";

function UploadBill() {
const [file, setFile] = useState(null);

const handleFileChange = (e) => {
const selectedFile = e.target.files[0];


if (selectedFile) {
  setFile(selectedFile);
}


};

const removeFile = () => {
setFile(null);
};

return (
<div
className="
bg-white
dark:bg-[#182152]

```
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

  {/* ================= HEADER ================= */}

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
    Upload Bill
  </h2>

  <p
    className="
      text-sm

      text-gray-500
      dark:text-[#C4B5FD]

      mt-1
      mb-6

      transition-colors
      duration-300
    "
  >
    Upload an image or PDF of your bill.
  </p>


  {/* ================= UPLOAD AREA ================= */}

  {!file ? (

    <label className="block cursor-pointer">

      <div
        className="
          border-2
          border-dashed

          border-gray-200
          dark:border-[#3B4785]

          rounded-xl

          p-10
          text-center

          hover:border-[#5B4CF0]
          dark:hover:border-[#A78BFA]

          hover:bg-purple-50/30
          dark:hover:bg-[#11183F]

          transition-colors
          duration-300
        "
      >

        <Upload
          size={36}
          className="
            mx-auto

            text-[#5B4CF0]
            dark:text-[#A78BFA]

            mb-4

            transition-colors
            duration-300
          "
        />

        <p
          className="
            text-gray-600
            dark:text-[#A78BFA]

            font-medium

            transition-colors
            duration-300
          "
        >
          Choose a bill to upload
        </p>

        <p
          className="
            text-sm

            text-gray-400
            dark:text-[#7F88B8]

            mt-1
          "
        >
          JPG, PNG or PDF
        </p>

        <span
          className="
            inline-block

            mt-5
            px-5
            py-3

            rounded-xl

            bg-[#5B4CF0]
            text-white

            dark:bg-[#A78BFA]
            dark:text-[#11183F]

            hover:bg-[#4B3DE0]
            dark:hover:bg-[#C4B5FD]

            transition-colors
            duration-300

            shadow-sm
            dark:shadow-[0_4px_15px_rgba(167,139,250,0.20)]
          "
        >
          Choose File
        </span>

      </div>


      <input
        type="file"
        accept="image/*,.pdf"
        onChange={handleFileChange}
        className="hidden"
      />

    </label>

  ) : (

    /* ================= SELECTED FILE ================= */

    <div
      className="
        flex
        items-center
        justify-between

        p-4
        rounded-xl

        bg-gray-50
        dark:bg-[#11183F]

        border
        border-gray-200
        dark:border-[#3B4785]

        transition-colors
        duration-300
      "
    >

      <div className="flex items-center gap-3">

        <div
          className="
            p-3
            rounded-lg

            bg-purple-100
            dark:bg-[#182152]

            text-[#5B4CF0]
            dark:text-[#A78BFA]

            transition-colors
            duration-300
          "
        >
          <FileText size={22} />
        </div>


        <div>

          <p
            className="
              font-medium

              text-gray-800
              dark:text-[#A78BFA]

              transition-colors
              duration-300
            "
          >
            {file.name}
          </p>

          <p
            className="
              text-sm

              text-gray-500
              dark:text-[#C4B5FD]
            "
          >
            {(file.size / 1024 / 1024).toFixed(2)} MB
          </p>

        </div>

      </div>


      <button
        type="button"
        onClick={removeFile}
        className="
          p-2
          rounded-lg

          hover:bg-gray-200
          dark:hover:bg-[#182152]

          transition-colors
          duration-300
        "
        aria-label="Remove file"
      >
        <X
          size={20}
          className="
            text-gray-500
            dark:text-[#A78BFA]
          "
        />
      </button>

    </div>

  )}

</div>


);
}

export default UploadBill;

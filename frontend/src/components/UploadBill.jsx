import { useState } from "react";

function UploadBill() {

  const [image, setImage] = useState(null);

  const handleChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (

    <div className="bg-white shadow-lg rounded-xl p-6">

      <h2 className="text-xl font-bold mb-5">
        Upload Bill
      </h2>

      <input
        type="file"
        accept="image/*,.pdf"
        onChange={handleChange}
      />

      {image && (
        <img
          src={image}
          alt="Bill Preview"
          className="mt-5 rounded-lg border w-64"
        />
      )}

    </div>
  );
}

export default UploadBill;
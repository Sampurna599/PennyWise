function Bills() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800">
        Bills
      </h1>

      <p className="text-gray-500 mt-2">
        Manage your upcoming and recurring bills.
      </p>

      <div className="mt-8 bg-white rounded-3xl border border-gray-100 shadow-sm p-8">
        <p className="text-gray-500">
          Your bills will appear here.
        </p>
      </div>
    </div>
  );
}

export default Bills;
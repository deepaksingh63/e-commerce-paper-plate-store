function Location() {
  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Our Location</h2>

        <p className="text-gray-600">
          Industrial Area, Your City, Your State
        </p>

        <iframe
          title="map"
          className="w-full h-72 mt-6 rounded"
          src="https://www.google.com/maps?q=india&output=embed"
        ></iframe>
      </div>
    </div>
  );
}

export default Location;

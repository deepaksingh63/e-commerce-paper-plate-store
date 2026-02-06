function About() {
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 py-16">
      <div className="max-w-5xl mx-auto px-6">

        {/* 🔥 HEADING */}
        <h1 className="text-4xl md:text-5xl font-extrabold text-white text-center mb-6">
          About Our Company
        </h1>

        <p className="text-center text-gray-400 max-w-3xl mx-auto mb-14 text-lg">
          We are a trusted manufacturer and supplier of high-quality disposable
          paper plates and bowls, serving events, hotels, caterers, and bulk
          buyers with consistency and reliability.
        </p>

        {/* 📦 CONTENT SECTIONS */}
        <div className="grid md:grid-cols-2 gap-10">

          {/* LEFT */}
          <div className="bg-gray-800 p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-white mb-4">
              Who We Are
            </h2>

            <p className="text-gray-300 leading-relaxed">
              <span className="font-semibold text-white">
                Paper Plate Store
              </span>{" "}
              is a locally operated manufacturing unit focused on producing
              strong, hygienic, and eco-friendly disposable paper plates and
              bowls. Our products are widely used in weddings, parties,
              restaurants, street food stalls, and large gatherings.
            </p>

            <p className="text-gray-300 leading-relaxed mt-4">
              We believe in quality, honest pricing, and long-term relationships
              with our customers.
            </p>
          </div>

          {/* RIGHT */}
          <div className="bg-gray-800 p-8 rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-white mb-4">
              What We Offer
            </h2>

            <ul className="space-y-3 text-gray-300">
              <li>✔ 13-inch Paper Plates (Silver, Buffet & Plain)</li>
              <li>✔ 4-inch & 6-inch Paper Bowls</li>
              <li>✔ Bulk & Wholesale Orders</li>
              <li>✔ Custom Quantity Bundles</li>
              <li>✔ Local Delivery Support</li>
            </ul>
          </div>
        </div>

        {/* ⭐ WHY CHOOSE US */}
        <div className="mt-16">
          <h2 className="text-3xl font-bold text-white text-center mb-10">
            Why Choose Us?
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-gray-800 p-6 rounded-xl text-center">
              <h3 className="font-semibold text-white mb-2">
                Consistent Quality
              </h3>
              <p className="text-gray-400 text-sm">
                Strong plates with reliable thickness.
              </p>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl text-center">
              <h3 className="font-semibold text-white mb-2">
                Bulk Friendly
              </h3>
              <p className="text-gray-400 text-sm">
                Best pricing for large orders.
              </p>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl text-center">
              <h3 className="font-semibold text-white mb-2">
                Fast Response
              </h3>
              <p className="text-gray-400 text-sm">
                Direct WhatsApp order support.
              </p>
            </div>

            <div className="bg-gray-800 p-6 rounded-xl text-center">
              <h3 className="font-semibold text-white mb-2">
                Local Delivery
              </h3>
              <p className="text-gray-400 text-sm">
                Transparent delivery charges.
              </p>
            </div>
          </div>
        </div>

        {/* 📞 FOOTER CTA */}
        <div className="mt-20 text-center">
          <p className="text-gray-400 mb-4 text-lg">
            Looking for reliable disposable plate supply?
          </p>

          <a
            href="https://wa.me/916390758373"
            className="inline-block bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
          >
            Contact on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

export default About;

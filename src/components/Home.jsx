import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen">

      {/* 🔥 HERO SECTION */}
      <section className="bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

          {/* LEFT CONTENT */}
          <div>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-white">
              High Quality{" "}
              <span className="text-gray-300">Paper Plates</span>
              <br />
              for Every Occasion
            </h1>

            <p className="mt-5 text-gray-400 text-lg max-w-xl">
              We manufacture and supply premium disposable paper plates
              & bowls for weddings, parties, hotels and bulk orders.
            </p>

            <div className="mt-8 flex gap-4">
              <Link
                to="/order"
                className="bg-white text-gray-900 px-6 py-3 rounded-lg text-lg font-medium hover:bg-gray-200 transition"
              >
                Order Now
              </Link>

              <a
                href="https://wa.me/916390758373"
                className="border border-gray-500 text-gray-200 px-6 py-3 rounded-lg text-lg hover:bg-gray-800 transition"
              >
                WhatsApp
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-center">
            <img
              src="/images/hero-plate.jpg"
              alt="Paper plates"
              className="rounded-xl shadow-2xl w-full max-w-md object-cover"
            />
          </div>
        </div>
      </section>

      {/* ⭐ FEATURES SECTION */}
      <section className="py-16 bg-gray-800">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-white">
            Why Choose Us?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-900 p-6 rounded-xl shadow text-center">
              <h3 className="text-xl font-semibold mb-2 text-white">
                Bulk Orders
              </h3>
              <p className="text-gray-400">
                Best prices for large quantity and wholesale orders.
              </p>
            </div>

            <div className="bg-gray-900 p-6 rounded-xl shadow text-center">
              <h3 className="text-xl font-semibold mb-2 text-white">
                Eco Friendly
              </h3>
              <p className="text-gray-400">
                Made from quality paper, safe for environment.
              </p>
            </div>

            <div className="bg-gray-900 p-6 rounded-xl shadow text-center">
              <h3 className="text-xl font-semibold mb-2 text-white">
                Fast Delivery
              </h3>
              <p className="text-gray-400">
                Local delivery with transparent charges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 📍 CTA STRIP */}
      <section className="bg-black py-14 text-center">
        <h2 className="text-3xl font-bold text-white">
          Ready to place your order?
        </h2>
        <p className="mt-3 text-lg text-gray-400">
          Contact us on WhatsApp or order directly from the website.
        </p>

        <Link
          to="/order"
          className="inline-block mt-6 bg-white text-black px-6 py-3 rounded-lg text-lg font-semibold hover:bg-gray-200 transition"
        >
          Go to Order Page
        </Link>
      </section>

    </div>
  );
}

export default Home;

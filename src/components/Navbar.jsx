import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const navItem = (path, label) => {
    const isActive = location.pathname === path;

    return (
      <Link
        to={path}
        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300
        ${
          isActive
            ? "bg-black text-white shadow-md"
            : "text-gray-700 hover:bg-gray-200"
        }`}
      >
        {label}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-50">
      <nav className="bg-white/70 backdrop-blur-xl border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          
          {/* BRAND */}
        <Link
  to="/"
  className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-black to-gray-600 bg-clip-text text-transparent"
>
  Paper Plate Store
</Link>


          {/* NAV BUTTONS */}
          <div className="flex gap-2">
            {navItem("/", "Home")}
            {navItem("/about", "About")}
            {navItem("/order", "Order")}
            {navItem("/location", "Location")}
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;

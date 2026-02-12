import { Link, useLocation } from "react-router";
import { Phone, Menu, X } from "lucide-react";
import { useState } from "react";
import logoImage from "@/assets/86c997f7c8bec70d550f29f0a035ce045bde077a.png";

export function Header() {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Products", path: "/products" },
    { name: "Contact Us", path: "/contact" },
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <img src={logoImage} alt="Locksmith Express Key" className="h-12 sm:h-16" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-yellow-600 ${
                  isActive(item.path)
                    ? "text-yellow-600 border-b-2 border-yellow-600 pb-1"
                    : "text-gray-700"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Call Button */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="text-right">
              <div className="text-xs text-gray-600">Call Today!</div>
              <a
                href="tel:8603333800"
                className="text-sm font-semibold text-gray-900 hover:text-yellow-600 transition-colors"
              >
                (860) 333-3800
              </a>
            </div>
            <a
              href="tel:8603333800"
              className="bg-yellow-500 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-600 transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4" />
              Call Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-900" />
            ) : (
              <Menu className="w-6 h-6 text-gray-900" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden pb-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMenuOpen(false)}
                className={`block py-2 px-4 rounded transition-colors ${
                  isActive(item.path)
                    ? "bg-yellow-500 text-black font-semibold"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <a
              href="tel:8603333800"
              className="block bg-yellow-500 text-black px-4 py-3 rounded-lg font-semibold text-center hover:bg-yellow-600 transition-colors"
            >
              <Phone className="w-4 h-4 inline mr-2" />
              Call (860) 333-3800
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}

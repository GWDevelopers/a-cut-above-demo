import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const PHONE = "(615) 499-2198";
const PHONE_HREF = "tel:+16154992198";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Services", path: "/services" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  const navBg = scrolled || menuOpen ? "bg-white shadow-sm" : "bg-transparent";
  const linkColor = scrolled || menuOpen ? "text-gray-800 hover:text-[#2D5016]" : "text-white hover:text-[#a8d08d]";
  const logoTextColor = scrolled || menuOpen ? "text-[#2D5016]" : "text-white";
  const phoneBg = scrolled || menuOpen ? "bg-[#2D5016] text-white" : "bg-white/20 text-white border border-white/40";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-18" style={{ height: "72px" }}>
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 cursor-pointer">
          <img
            src="https://public.readdy.ai/ai/img_res/d877d628-c3a7-434a-8895-16ec21374554.png"
            alt="A Cut Above Landscaping Logo"
            className="h-10 w-10 object-contain"
          />
          <span className={`font-bold text-xl transition-colors duration-300 ${logoTextColor}`} style={{ fontFamily: "'Playfair Display', serif" }}>
            A Cut Above
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium uppercase tracking-widest transition-colors duration-200 whitespace-nowrap ${
                isActive(link.path)
                  ? scrolled ? "text-[#2D5016] border-b-2 border-[#2D5016]" : "text-white border-b-2 border-white"
                  : linkColor
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Phone CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={PHONE_HREF}
            className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer whitespace-nowrap ${phoneBg}`}
          >
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-phone-fill text-sm"></i>
            </div>
            {PHONE}
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className={`md:hidden flex flex-col gap-1.5 p-2 cursor-pointer ${scrolled || menuOpen ? "text-[#2D5016]" : "text-white"}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2 bg-[#2D5016]" : "bg-current"}`}></span>
          <span className={`block w-6 h-0.5 transition-all duration-300 ${menuOpen ? "opacity-0" : "bg-current"}`}></span>
          <span className={`block w-6 h-0.5 transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2 bg-[#2D5016]" : "bg-current"}`}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="bg-white border-t border-gray-100 px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-semibold uppercase tracking-widest py-2 border-b border-gray-100 cursor-pointer whitespace-nowrap ${
                isActive(link.path) ? "text-[#2D5016]" : "text-gray-700"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={PHONE_HREF}
            className="flex items-center justify-center gap-2 mt-2 bg-[#2D5016] text-white rounded-full py-3 font-semibold cursor-pointer whitespace-nowrap"
          >
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-phone-fill"></i>
            </div>
            Call {PHONE}
          </a>
        </div>
      </div>
    </nav>
  );
}

import { Link } from "react-router-dom";

const PHONE = "(615) 499-2198";
const PHONE_HREF = "tel:+16154992198";
const ADDRESS = "100 N Mt Juliet Rd, Mt. Juliet, TN 37122";

export default function Footer() {
  return (
    <footer className="bg-[#1a2e0f] text-white">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="https://public.readdy.ai/ai/img_res/d877d628-c3a7-434a-8895-16ec21374554.png"
                alt="A Cut Above Logo"
                className="h-10 w-10 object-contain"
              />
              <span className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                A Cut Above
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Professional landscaping services in Nashville &amp; Mt. Juliet, TN. Quality work, reliable service, and customer satisfaction guaranteed.
            </p>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center gap-2 bg-[#4a8c1c] hover:bg-[#3a7010] text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap"
            >
              <div className="w-4 h-4 flex items-center justify-center">
                <i className="ri-phone-fill"></i>
              </div>
              {PHONE}
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#a8d08d] mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: "Home", path: "/" },
                { label: "Services", path: "/services" },
                { label: "About Us", path: "/about" },
                { label: "Contact", path: "/contact" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-white text-sm transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <div className="w-3 h-3 flex items-center justify-center">
                      <i className="ri-arrow-right-s-line text-[#4a8c1c]"></i>
                    </div>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-[#a8d08d] mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 flex items-center justify-center mt-0.5 flex-shrink-0">
                  <i className="ri-phone-fill text-[#4a8c1c]"></i>
                </div>
                <a href={PHONE_HREF} className="text-gray-300 hover:text-white text-sm transition-colors cursor-pointer">{PHONE}</a>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 flex items-center justify-center mt-0.5 flex-shrink-0">
                  <i className="ri-map-pin-fill text-[#4a8c1c]"></i>
                </div>
                <span className="text-gray-300 text-sm">{ADDRESS}</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 flex items-center justify-center mt-0.5 flex-shrink-0">
                  <i className="ri-time-fill text-[#4a8c1c]"></i>
                </div>
                <div className="text-gray-300 text-sm">
                  <p>Mon–Fri: 7 AM – 6 PM</p>
                  <p>Sat: 8 AM – 7 PM</p>
                  <p>Sun: Closed</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-5 h-5 flex items-center justify-center mt-0.5 flex-shrink-0">
                  <i className="ri-map-2-fill text-[#4a8c1c]"></i>
                </div>
                <span className="text-gray-300 text-sm">Nashville &amp; surrounding areas</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">&copy; 2026 A Cut Above Landscaping. All rights reserved.</p>
          <p className="text-gray-500 text-sm">Serving Nashville TN &amp; Mt. Juliet TN</p>
        </div>
      </div>
    </footer>
  );
}

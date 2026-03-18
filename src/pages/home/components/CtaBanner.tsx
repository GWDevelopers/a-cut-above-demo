import { Link } from "react-router-dom";

const PHONE_HREF = "tel:+16154992198";
const PHONE = "(615) 499-2198";

export default function CtaBanner() {
  return (
    <section className="relative py-28 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=beautiful%20freshly%20mowed%20green%20lawn%20with%20morning%20dew%20glistening%20in%20sunlight%2C%20professional%20landscaping%20result%20in%20Tennessee%20suburb%2C%20lush%20healthy%20grass%20with%20crisp%20mowing%20lines%2C%20warm%20golden%20morning%20light%2C%20vibrant%20green%20yard%2C%20clean%20landscaped%20property%20exterior&width=1920&height=800&seq=cta001&orientation=landscape"
          alt="Professional lawn care Nashville"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a2e0f]/85 to-[#2D5016]/70"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <span className="inline-block text-[#a8d08d] text-sm font-bold uppercase tracking-widest mb-4">Ready to Get Started?</span>
        <h2 className="text-white text-4xl md:text-5xl font-bold mb-5" style={{ fontFamily: "'Playfair Display', serif" }}>
          Ready to Transform Your Lawn?
        </h2>
        <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">
          Get your free estimate today. No obligation, fast response. We serve Nashville, Mt. Juliet, and surrounding Middle Tennessee areas.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={PHONE_HREF}
            className="flex items-center gap-3 bg-white text-[#2D5016] px-8 py-4 rounded-full font-bold text-base hover:bg-[#f0f8e8] transition-colors cursor-pointer whitespace-nowrap"
          >
            <div className="w-8 h-8 flex items-center justify-center bg-[#f5a623] rounded-full flex-shrink-0">
              <i className="ri-phone-fill text-white text-sm"></i>
            </div>
            Call {PHONE}
          </a>
          <Link
            to="/contact"
            className="flex items-center gap-2 border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-full font-bold text-base transition-colors cursor-pointer whitespace-nowrap"
          >
            Get a Free Estimate
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-arrow-right-line"></i>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

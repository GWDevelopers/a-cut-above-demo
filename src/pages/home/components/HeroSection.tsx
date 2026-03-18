import { Link } from "react-router-dom";

const PHONE_HREF = "tel:+16154992198";
const PHONE = "(615) 499-2198";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=perfectly%20manicured%20lush%20green%20lawn%20at%20golden%20hour%20in%20Nashville%20Tennessee%2C%20professional%20landscaping%20with%20crisp%20edges%2C%20vibrant%20emerald%20grass%2C%20warm%20sunlight%20casting%20long%20shadows%2C%20oak%20trees%20in%20background%20with%20soft%20bokeh%2C%20morning%20dew%20on%20grass%20blades%2C%20high%20quality%20professional%20photography%2C%20rich%20saturated%20greens%2C%20peaceful%20suburban%20yard&width=1920&height=1080&seq=hero001&orientation=landscape"
          alt="Professional landscaping Nashville TN"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 w-full text-center px-6 py-32 flex flex-col items-center">
        <div className="inline-flex items-center gap-2 bg-[#4a8c1c]/80 text-white px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6">
          <div className="w-3 h-3 flex items-center justify-center">
            <i className="ri-leaf-fill"></i>
          </div>
          Nashville &amp; Mt. Juliet, TN
        </div>

        <h1 className="text-white font-extrabold leading-tight mb-6 max-w-4xl" style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>
          Professional Landscaping Services in Nashville &amp; Mt. Juliet, TN
        </h1>

        <p className="text-white/85 text-lg md:text-xl mb-10 max-w-2xl leading-relaxed font-light">
          Reliable. Quality-Driven. Locally Trusted. Transforming yards across Middle Tennessee with expert lawn care and landscaping design.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a
            href={PHONE_HREF}
            className="flex items-center gap-2 bg-[#4a8c1c] hover:bg-[#3a7010] text-white px-8 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap shadow-lg hover:shadow-xl hover:-translate-y-0.5"
          >
            <div className="w-5 h-5 flex items-center justify-center">
              <i className="ri-phone-fill"></i>
            </div>
            Call Now: {PHONE}
          </a>
          <Link
            to="/contact"
            className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border-2 border-white text-white px-8 py-4 rounded-full font-bold text-base transition-all cursor-pointer whitespace-nowrap backdrop-blur-sm hover:-translate-y-0.5"
          >
            <div className="w-5 h-5 flex items-center justify-center">
              <i className="ri-file-list-3-line"></i>
            </div>
            Get a Free Estimate
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 mt-14">
          {[
            { icon: "ri-shield-check-fill", text: "Licensed & Insured" },
            { icon: "ri-star-fill", text: "5-Star Rated" },
            { icon: "ri-map-pin-2-fill", text: "Locally Owned" },
          ].map((badge) => (
            <div key={badge.text} className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20">
              <div className="w-4 h-4 flex items-center justify-center">
                <i className={`${badge.icon} text-[#a8d08d] text-sm`}></i>
              </div>
              <span className="text-white/90 text-sm font-medium whitespace-nowrap">{badge.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-1.5">
          <div className="w-1.5 h-2.5 bg-white/60 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}

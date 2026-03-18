import Navbar from "../../components/feature/Navbar";
import Footer from "../../components/feature/Footer";
import { Link } from "react-router-dom";

const PHONE_HREF = "tel:+16154992198";
const PHONE = "(615) 499-2198";

const services = [
  {
    title: "Lawn Care & Maintenance",
    desc: "Our comprehensive lawn care maintenance plans keep your property looking pristine year-round. We evaluate your soil, grass type, and local Nashville climate to create a tailored care schedule. Services include fertilization, weed control, aeration, and regular health assessments to ensure your lawn stays lush and green.",
    features: ["Regular lawn assessments", "Fertilization programs", "Weed &amp; pest control", "Aeration services", "Seasonal adjustments"],
    img: "https://readdy.ai/api/search-image?query=professional%20lawn%20care%20technician%20in%20green%20uniform%20treating%20healthy%20vibrant%20green%20lawn%20in%20Tennessee%20suburb%2C%20fertilizing%20equipment%2C%20lush%20grass%2C%20sunny%20day%2C%20professional%20landscaping%20service%2C%20neat%20residential%20yard%20with%20flower%20beds&width=700&height=480&seq=svc001&orientation=landscape",
    alt: "Lawn care maintenance Nashville TN",
  },
  {
    title: "Lawn Mowing & Edging",
    desc: "Crisp, professional lawn mowing and edging services that give your yard that clean, finished look every time. Our team uses commercial-grade equipment to deliver a perfectly uniform cut and razor-sharp edges along driveways, sidewalks, and garden beds — making your Mt. Juliet property stand out on the block.",
    features: ["Consistent mow height", "Crisp edge definition", "Trimming around obstacles", "Clipping removal", "Weekly or bi-weekly scheduling"],
    img: "https://readdy.ai/api/search-image?query=professional%20lawn%20mower%20cutting%20perfectly%20striped%20green%20grass%20in%20residential%20yard%2C%20neat%20mowing%20lines%20on%20lush%20lawn%2C%20Tennessee%20suburb%20neighborhood%2C%20commercial%20grade%20mowing%20equipment%2C%20vibrant%20green%20turf%2C%20sunny%20summer%20day%20landscaping&width=700&height=480&seq=svc002&orientation=landscape",
    alt: "Lawn mowing edging Mt Juliet TN",
  },
  {
    title: "Mulching & Landscaping Design",
    desc: "Transform your outdoor spaces with our expert mulching and landscape design services. Fresh mulch enhances moisture retention, suppresses weeds, and adds beautiful curb appeal. Our design team will work with you to create stunning garden beds, pathways, and plantings that perfectly complement your Nashville home.",
    features: ["Custom landscape design", "Premium mulch installation", "Planting bed creation", "Decorative stone &amp; borders", "Native plant selection"],
    img: "https://readdy.ai/api/search-image?query=beautiful%20landscaped%20garden%20bed%20with%20dark%20brown%20mulch%2C%20colorful%20flowering%20plants%2C%20ornamental%20grasses%2C%20professional%20landscape%20design%20in%20Tennessee%20residential%20home%2C%20neat%20garden%20borders%2C%20lush%20planting%20design%2C%20curb%20appeal%20landscaping&width=700&height=480&seq=svc003&orientation=landscape",
    alt: "Mulching landscaping design Nashville",
  },
  {
    title: "Sod Installation",
    desc: "Get an instantly beautiful, lush lawn with our professional sod installation service. We prepare the soil, select the right grass variety for Middle Tennessee's climate, and expertly lay sod for a seamless result. Perfect for new construction, lawn restoration, or replacing damaged areas — results you can enjoy immediately.",
    features: ["Soil preparation", "Premium sod varieties", "Expert installation", "Post-install watering plan", "Growth guarantee"],
    img: "https://readdy.ai/api/search-image?query=professional%20sod%20installation%20being%20laid%20on%20residential%20lawn%2C%20fresh%20green%20sod%20rolls%20being%20placed%20on%20prepared%20soil%2C%20landscaping%20crew%20installing%20new%20turf%20in%20Tennessee%20yard%2C%20perfectly%20aligned%20sod%20pieces%2C%20lush%20green%20fresh%20sod%20installation%2C%20professional%20lawn%20service&width=700&height=480&seq=svc004&orientation=landscape",
    alt: "Sod installation Nashville Mt Juliet",
  },
  {
    title: "Yard Cleanups",
    desc: "Seasonal or one-time yard cleanups to restore order and beauty to your property. We remove leaves, debris, fallen branches, and overgrowth to leave your yard looking immaculate. Whether you need a spring refresh or fall cleanup before winter, our team handles everything efficiently and thoroughly.",
    features: ["Leaf removal &amp; bagging", "Debris clearing", "Branch &amp; limb removal", "Overgrowth trimming", "Haul-away service"],
    img: "https://readdy.ai/api/search-image?query=yard%20cleanup%20crew%20raking%20and%20collecting%20autumn%20leaves%20in%20suburban%20yard%20Tennessee%2C%20bags%20of%20yard%20debris%2C%20clean%20pristine%20lawn%20emerging%20after%20cleanup%2C%20fall%20landscaping%20service%2C%20workers%20cleaning%20yard%2C%20clear%20skies%2C%20professional%20yard%20maintenance&width=700&height=480&seq=svc005&orientation=landscape",
    alt: "Yard cleanup Nashville TN",
  },
  {
    title: "Seasonal Services",
    desc: "Year-round property care tailored to each season in Middle Tennessee. Spring prep gets your lawn ready for growth. Summer maintenance keeps it healthy through the heat. Fall cleanups remove debris and prepare for dormancy. We ensure your lawn looks great no matter what season it is.",
    features: ["Spring lawn preparation", "Summer heat management", "Fall leaf cleanups", "Winter protection prep", "Seasonal planting"],
    img: "https://readdy.ai/api/search-image?query=seasonal%20landscaping%20service%20in%20Tennessee%20showing%20beautiful%20yard%20in%20autumn%20with%20colorful%20leaves%20and%20green%20lawn%2C%20professional%20landscape%20maintenance%2C%20residential%20property%20with%20fall%20flowers%20and%20manicured%20lawn%2C%20warm%20sunset%20lighting%2C%20curb%20appeal%20property&width=700&height=480&seq=svc006&orientation=landscape",
    alt: "Seasonal landscaping services Nashville",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />

      {/* Hero Banner */}
      <section className="relative h-64 md:h-80 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://readdy.ai/api/search-image?query=professional%20landscaping%20tools%20on%20lush%20green%20grass%2C%20lawn%20care%20equipment%20on%20healthy%20turf%2C%20garden%20shears%20rakes%20on%20vibrant%20green%20lawn%2C%20professional%20landscaping%20Nashville%20Tennessee%2C%20high%20quality%20tools%20close%20up%20on%20grass%20background&width=1920&height=600&seq=svchero001&orientation=landscape"
            alt="Landscaping services Nashville TN"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a2e0f]/70 to-[#1a2e0f]/80"></div>
        </div>
        <div className="relative z-10 text-center px-6">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center justify-center gap-2 text-white/60 text-sm">
              <li><Link to="/" className="hover:text-white cursor-pointer">Home</Link></li>
              <li className="w-3 h-3 flex items-center justify-center"><i className="ri-arrow-right-s-line"></i></li>
              <li className="text-white">Services</li>
            </ol>
          </nav>
          <h1 className="text-white text-4xl md:text-5xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Our Services</h1>
          <p className="text-white/75 mt-3 text-lg">Expert lawn care &amp; landscaping in Nashville and Mt. Juliet, TN</p>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-20">
          {services.map((service, index) => (
            <article key={service.title} className={`flex flex-col ${index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"} gap-12 items-center`}>
              {/* Image */}
              <div className="lg:w-1/2 w-full">
                <div className="rounded-2xl overflow-hidden w-full h-72 md:h-80">
                  <img
                    src={service.img}
                    alt={service.alt}
                    className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="lg:w-1/2 w-full">
                <div className="inline-flex items-center gap-2 bg-[#e8f5e0] text-[#2D5016] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-4">
                  <div className="w-3 h-3 flex items-center justify-center">
                    <i className="ri-leaf-fill"></i>
                  </div>
                  Landscaping Nashville TN
                </div>
                <h4 className="text-3xl font-bold text-[#1a2e0f] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                  <a id={service.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="scroll-mt-24">{service.title}</a>
                </h4>
                <p className="text-gray-600 leading-relaxed mb-6" dangerouslySetInnerHTML={{ __html: service.desc }} />
                <ul className="space-y-2 mb-8">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-gray-700 text-sm" dangerouslySetInnerHTML={{
                      __html: `<div class="w-5 h-5 flex items-center justify-center bg-[#e8f5e0] rounded-full flex-shrink-0"><i class="ri-check-line text-[#2D5016] text-xs"></i></div><span>${f}</span>`
                    }} />
                  ))}
                </ul>
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center gap-2 bg-[#2D5016] hover:bg-[#1a2e0f] text-white px-6 py-3 rounded-full font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-phone-fill"></i>
                  </div>
                  Request This Service
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#2D5016] py-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-white text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Ready for a Free Estimate?
          </h2>
          <p className="text-white/75 text-lg mb-8">Contact our lawn service Mt. Juliet team today — no obligation, fast response.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-2 bg-white text-[#2D5016] px-8 py-3.5 rounded-full font-bold cursor-pointer whitespace-nowrap hover:bg-[#f0f8e8] transition-colors"
            >
              <div className="w-4 h-4 flex items-center justify-center"><i className="ri-phone-fill"></i></div>
              Call {PHONE}
            </a>
            <Link
              to="/contact"
              className="flex items-center gap-2 border-2 border-white/50 text-white hover:border-white px-8 py-3.5 rounded-full font-bold cursor-pointer whitespace-nowrap transition-colors"
            >
              Get a Free Estimate
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

import { Link } from "react-router-dom";
import Navbar from "../../components/feature/Navbar";
import Footer from "../../components/feature/Footer";

const PHONE_HREF = "tel:+16154992198";
const PHONE = "(615) 499-2198";

const values = [
  {
    icon: "ri-medal-2-fill",
    title: "Quality Workmanship",
    desc: "We take pride in every yard we touch. Our team uses professional equipment and proven techniques to deliver results that exceed expectations every single time.",
  },
  {
    icon: "ri-time-fill",
    title: "Reliable Service",
    desc: "When we schedule a visit, we show up — on time, prepared, and ready to work. Consistency is at the heart of everything we do for our Nashville and Mt. Juliet customers.",
  },
  {
    icon: "ri-heart-fill",
    title: "Customer Satisfaction",
    desc: "Your satisfaction is our #1 priority. We communicate throughout every project and don't consider the job done until you're 100% happy with the results.",
  },
];

const stats = [
  { value: "10+", label: "Years of Experience" },
  { value: "500+", label: "Happy Customers" },
  { value: "50+", label: "Cities Served" },
  { value: "100%", label: "Satisfaction Guaranteed" },
];

export default function About() {
  return (
    <div className="min-h-screen" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />

      {/* Hero Banner */}
      <section className="relative h-64 md:h-80 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://readdy.ai/api/search-image?query=professional%20landscaping%20crew%20working%20on%20beautiful%20residential%20property%20in%20Tennessee%2C%20team%20of%20workers%20in%20matching%20green%20uniforms%2C%20sunny%20day%2C%20well%20maintained%20lawn%20and%20garden%2C%20suburban%20neighborhood%2C%20professional%20landscape%20service%20team&width=1920&height=600&seq=abouthero001&orientation=landscape"
            alt="About A Cut Above Landscaping Nashville"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a2e0f]/70 to-[#1a2e0f]/80"></div>
        </div>
        <div className="relative z-10 text-center px-6">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center justify-center gap-2 text-white/60 text-sm">
              <li><Link to="/" className="hover:text-white cursor-pointer">Home</Link></li>
              <li className="w-3 h-3 flex items-center justify-center"><i className="ri-arrow-right-s-line"></i></li>
              <li className="text-white">About Us</li>
            </ol>
          </nav>
          <h1 className="text-white text-4xl md:text-5xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>About A Cut Above</h1>
          <p className="text-white/75 mt-3 text-lg">Your trusted local landscaping partner in Nashville &amp; Mt. Juliet, TN</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2 w-full">
              <div className="rounded-2xl overflow-hidden w-full h-96">
                <img
                  src="https://readdy.ai/api/search-image?query=beautiful%20professionally%20landscaped%20backyard%20in%20Tennessee%2C%20lush%20green%20lawn%20with%20perfectly%20trimmed%20edges%2C%20colorful%20flower%20beds%2C%20patio%20area%20with%20outdoor%20furniture%2C%20trees%20and%20shrubs%20neatly%20pruned%2C%20warm%20afternoon%20sunlight%2C%20curb%20appeal%20residential%20landscaping&width=700&height=550&seq=about001&orientation=portrait"
                  alt="Professional landscaping Mt Juliet TN"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:w-1/2 w-full">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#4a8c1c] mb-4">Our Story</span>
              <h2 className="text-4xl font-bold text-[#1a2e0f] mb-6 leading-tight" style={{ fontFamily: "'Playfair Display', serif" }}>
                A Reliable, Local Landscaping Provider Serving Middle Tennessee
              </h2>
              <p className="text-gray-600 leading-relaxed mb-5 text-base">
                A Cut Above was founded with a simple mission: to deliver exceptional <strong>lawn care in Nashville</strong> and the surrounding areas with the kind of consistency and quality that makes a real difference. As a locally owned and operated business based in Mt. Juliet, TN, we understand the unique needs of Middle Tennessee landscapes.
              </p>
              <p className="text-gray-600 leading-relaxed mb-5 text-base">
                From <strong>landscaping Nashville TN</strong> properties to keeping Mt. Juliet yards pristine, we've built our reputation on showing up when we say we will and doing the job right. Every member of our crew is trained, professional, and genuinely passionate about outdoor spaces.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8 text-base">
                Whether you need weekly lawn maintenance or a complete yard transformation, A Cut Above brings the same dedication to quality every single time. We're not just a <strong>lawn service Mt. Juliet</strong> — we're your neighbors.
              </p>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 bg-[#2D5016] hover:bg-[#1a2e0f] text-white px-7 py-3.5 rounded-full font-semibold transition-colors cursor-pointer whitespace-nowrap"
              >
                <div className="w-4 h-4 flex items-center justify-center"><i className="ri-phone-fill"></i></div>
                Call Us: {PHONE}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16" style={{ background: "#f7faf4" }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center py-8 bg-white rounded-2xl border border-gray-100">
                <div className="text-4xl font-extrabold text-[#2D5016] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {stat.value}
                </div>
                <div className="text-gray-500 text-sm font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#4a8c1c] mb-3">Why Choose Us</span>
            <h2 className="text-4xl font-bold text-[#1a2e0f]" style={{ fontFamily: "'Playfair Display', serif" }}>
              Our Core Values
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v) => (
              <div key={v.title} className="rounded-2xl p-8 text-center border border-gray-100 hover:border-[#a8d08d] transition-all" style={{ background: "#f7faf4" }}>
                <div className="w-16 h-16 flex items-center justify-center bg-[#2D5016] rounded-xl mx-auto mb-5">
                  <i className={`${v.icon} text-white text-2xl`}></i>
                </div>
                <h3 className="text-xl font-bold text-[#1a2e0f] mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>{v.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#2D5016] py-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-white text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Let's Work Together
          </h2>
          <p className="text-white/75 text-lg mb-8">Experience the A Cut Above difference. Serving Nashville, Mt. Juliet &amp; surrounding communities.</p>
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

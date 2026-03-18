import { Link } from "react-router-dom";

const services = [
  {
    icon: "ri-scissors-cut-fill",
    title: "Lawn Care & Maintenance",
    desc: "Comprehensive lawn care plans tailored to your property. We keep your grass healthy, green, and thriving all season long in the Nashville area.",
    color: "#e8f5e0",
  },
  {
    icon: "ri-tools-fill",
    title: "Lawn Mowing & Edging",
    desc: "Precision mowing and crisp edging for a clean, polished look. Our team delivers sharp, consistent results every visit.",
    color: "#f0f8e8",
  },
  {
    icon: "ri-plant-fill",
    title: "Mulching & Landscaping Design",
    desc: "Enhance curb appeal with professional mulching and creative landscape design that transforms your outdoor space.",
    color: "#e8f5e0",
  },
  {
    icon: "ri-grid-fill",
    title: "Sod Installation",
    desc: "Get an instant, lush lawn with expert sod installation. We source quality sod and guarantee professional results for Mt. Juliet and Nashville homes.",
    color: "#f0f8e8",
  },
  {
    icon: "ri-leaf-fill",
    title: "Yard Cleanups",
    desc: "Seasonal and one-time yard cleanups to remove debris, leaves, and overgrowth — leaving your property looking its absolute best.",
    color: "#e8f5e0",
  },
  {
    icon: "ri-calendar-event-fill",
    title: "Seasonal Services",
    desc: "Spring prep, fall cleanups, and everything in between. We handle all seasonal landscaping needs so you don't have to.",
    color: "#f0f8e8",
  },
];

export default function ServicesOverview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#4a8c1c] mb-3">What We Do</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a2e0f] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            Comprehensive Lawn Care Solutions
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            From basic lawn mowing to full landscaping design, we offer everything your property needs to look its best year-round.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl border border-gray-100 p-7 hover:border-[#a8d08d] hover:-translate-y-1 transition-all duration-200 cursor-default group"
              style={{ background: service.color }}
            >
              <div className="w-14 h-14 flex items-center justify-center bg-[#2D5016] rounded-xl mb-5">
                <i className={`${service.icon} text-white text-2xl`}></i>
              </div>
              <h3 className="text-lg font-bold text-[#1a2e0f] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                {service.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 bg-[#2D5016] hover:bg-[#1a2e0f] text-white px-8 py-3.5 rounded-full font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            View All Services
            <div className="w-4 h-4 flex items-center justify-center">
              <i className="ri-arrow-right-line"></i>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}

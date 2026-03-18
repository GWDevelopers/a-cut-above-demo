const testimonials = [
  {
    name: "Sarah M.",
    location: "Nashville, TN",
    rating: 5,
    text: "A Cut Above completely transformed our backyard. The team was professional, on time, and the results were incredible. Our lawn has never looked better! We use them for weekly lawn service.",
    initials: "SM",
  },
  {
    name: "James R.",
    location: "Mt. Juliet, TN",
    rating: 5,
    text: "Best landscaping company in Mt. Juliet, no question. They did our sod installation and the yard looks absolutely perfect. Highly recommend for anyone needing lawn care in the Nashville area.",
    initials: "JR",
  },
  {
    name: "Linda K.",
    location: "Hermitage, TN",
    rating: 5,
    text: "Called for a yard cleanup and they went above and beyond. Every leaf, every branch — spotless. Friendly crew and very fair pricing. Will definitely use again for seasonal services.",
    initials: "LK",
  },
  {
    name: "Tom B.",
    location: "Old Hickory, TN",
    rating: 5,
    text: "I've tried several lawn services in the Nashville area and A Cut Above is by far the best. Consistent, reliable, and they actually care about quality. My neighbors keep asking who does our lawn!",
    initials: "TB",
  },
  {
    name: "Angela P.",
    location: "Donelson, TN",
    rating: 5,
    text: "The mulching and landscaping design they did for our front yard was stunning. They listened to exactly what we wanted and delivered. Very satisfied customers here!",
    initials: "AP",
  },
  {
    name: "Kevin D.",
    location: "Lebanon, TN",
    rating: 5,
    text: "Quick response, professional service, and excellent results. Our yard needed serious help after the winter and they made it look brand new. Great lawn service Mt. Juliet area!",
    initials: "KD",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-24" style={{ background: "#f7faf4" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#4a8c1c] mb-3">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#1a2e0f] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
            What Our Customers Are Saying
          </h2>
          <p className="text-gray-500 text-lg">Trusted by hundreds of homeowners across Nashville &amp; Mt. Juliet, TN</p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-7 border border-gray-100 hover:border-[#a8d08d] transition-all duration-200">
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <div key={i} className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-star-fill text-[#f5a623] text-sm"></i>
                  </div>
                ))}
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">"{t.text}"</p>
              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                <div className="w-10 h-10 flex items-center justify-center bg-[#2D5016] rounded-full flex-shrink-0">
                  <span className="text-white text-xs font-bold">{t.initials}</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1a2e0f]">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

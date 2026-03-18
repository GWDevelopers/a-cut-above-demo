import { useState, FormEvent } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/feature/Navbar";
import Footer from "../../components/feature/Footer";

const PHONE = "(615) 499-2198";
const PHONE_HREF = "tel:+16154992198";
const ADDRESS = "100 N Mt Juliet Rd, Mt. Juliet, TN 37122";
const FORM_URL = "https://readdy.ai/api/form/d6te1qgq778icnc8unh0";

const HOURS = [
  { day: "Monday", hours: "7 AM – 6 PM", open: true },
  { day: "Tuesday", hours: "7 AM – 6 PM", open: true },
  { day: "Wednesday", hours: "7 AM – 6 PM", open: true },
  { day: "Thursday", hours: "7 AM – 6 PM", open: true },
  { day: "Friday", hours: "7 AM – 6 PM", open: true },
  { day: "Saturday", hours: "8 AM – 7 PM", open: true },
  { day: "Sunday", hours: "Closed", open: false },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [charCount, setCharCount] = useState(0);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === "message") {
      if (value.length > 500) return;
      setCharCount(value.length);
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (charCount > 500) return;
    setStatus("loading");
    try {
      const body = new URLSearchParams({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: formData.message,
      });
      const res = await fetch(FORM_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", phone: "", message: "" });
        setCharCount(0);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="min-h-screen" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Navbar />

      {/* Hero Banner */}
      <section className="relative h-56 md:h-72 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://readdy.ai/api/search-image?query=beautiful%20residential%20front%20yard%20with%20lush%20green%20landscaping%2C%20manicured%20lawn%20with%20flower%20beds%20and%20shrubs%2C%20Tennessee%20suburban%20home%20exterior%2C%20curb%20appeal%20landscaping%2C%20sunny%20day%2C%20professional%20lawn%20care%20result%2C%20neat%20clean%20yard&width=1920&height=500&seq=contacthero001&orientation=landscape"
            alt="Contact A Cut Above Landscaping"
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a2e0f]/70 to-[#1a2e0f]/80"></div>
        </div>
        <div className="relative z-10 text-center px-6">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex items-center justify-center gap-2 text-white/60 text-sm">
              <li><Link to="/" className="hover:text-white cursor-pointer">Home</Link></li>
              <li className="w-3 h-3 flex items-center justify-center"><i className="ri-arrow-right-s-line"></i></li>
              <li className="text-white">Contact</li>
            </ol>
          </nav>
          <h1 className="text-white text-4xl md:text-5xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Contact Us</h1>
          <p className="text-white/75 mt-3 text-lg">Get your free landscaping estimate today</p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">

            {/* Form */}
            <div className="lg:w-3/5 w-full">
              <div className="bg-white rounded-2xl border border-gray-100 p-8">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#4a8c1c] mb-3">Send Us a Message</span>
                <h2 className="text-3xl font-bold text-[#1a2e0f] mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Let's Discuss Your<br />Landscaping Needs
                </h2>
                <p className="text-gray-500 text-sm mb-8">Fill out the form and we'll get back to you quickly with a free estimate.</p>

                {status === "success" ? (
                  <div className="bg-[#e8f5e0] border border-[#a8d08d] rounded-xl p-6 text-center">
                    <div className="w-12 h-12 flex items-center justify-center bg-[#2D5016] rounded-full mx-auto mb-4">
                      <i className="ri-check-line text-white text-xl"></i>
                    </div>
                    <h3 className="text-[#1a2e0f] font-bold text-lg mb-2">Message Sent!</h3>
                    <p className="text-gray-600 text-sm">Thanks for reaching out! We'll contact you soon about your landscaping project.</p>
                    <button
                      onClick={() => setStatus("idle")}
                      className="mt-4 text-[#2D5016] text-sm font-semibold underline cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    data-readdy-form
                    id="contact-form"
                    className="space-y-5"
                  >
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="name">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        className="w-full bg-gray-50 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 border border-gray-200 focus:outline-none focus:border-[#4a8c1c] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="email">
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full bg-gray-50 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 border border-gray-200 focus:outline-none focus:border-[#4a8c1c] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="phone">
                        Phone Number <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(615) 000-0000"
                        className="w-full bg-gray-50 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 border border-gray-200 focus:outline-none focus:border-[#4a8c1c] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="message">
                        Message <span className="text-red-400">*</span>
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        value={formData.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Tell us about your landscaping project, service area, and any specific needs..."
                        className="w-full bg-gray-50 rounded-xl px-4 py-3 text-sm text-gray-800 placeholder-gray-400 border border-gray-200 focus:outline-none focus:border-[#4a8c1c] transition-colors resize-none"
                      />
                      <div className={`text-xs mt-1 text-right ${charCount >= 500 ? "text-red-500" : "text-gray-400"}`}>
                        {charCount}/500
                      </div>
                    </div>

                    {status === "error" && (
                      <p className="text-red-500 text-sm bg-red-50 rounded-lg px-4 py-3">Something went wrong. Please try again or call us directly.</p>
                    )}

                    <button
                      type="submit"
                      disabled={status === "loading" || charCount > 500}
                      className="w-full bg-[#2D5016] hover:bg-[#1a2e0f] disabled:opacity-60 text-white py-3.5 rounded-xl font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {status === "loading" ? "Sending..." : "Send Message"}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Info Panel */}
            <div className="lg:w-2/5 w-full flex flex-col gap-5">
              {/* Phone */}
              <div className="bg-[#2D5016] rounded-2xl p-7 text-white">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 flex items-center justify-center bg-white/20 rounded-xl">
                    <i className="ri-phone-fill text-xl"></i>
                  </div>
                  <div>
                    <p className="text-[#a8d08d] text-xs font-bold uppercase tracking-widest">Call Us</p>
                    <p className="text-white font-bold text-xl">{PHONE}</p>
                  </div>
                </div>
                <a
                  href={PHONE_HREF}
                  className="flex items-center justify-center gap-2 w-full bg-white text-[#2D5016] hover:bg-[#f0f8e8] py-3 rounded-xl font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  <div className="w-4 h-4 flex items-center justify-center"><i className="ri-phone-fill"></i></div>
                  Tap to Call Now
                </a>
              </div>

              {/* Address */}
              <div className="bg-[#f7faf4] rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 flex items-center justify-center bg-[#2D5016] rounded-lg">
                    <i className="ri-map-pin-fill text-white text-sm"></i>
                  </div>
                  <p className="text-[#2D5016] text-xs font-bold uppercase tracking-widest">Our Address</p>
                </div>
                <p className="text-gray-700 font-semibold text-sm">{ADDRESS}</p>
                <a
                  href="https://maps.google.com/?q=100+N+Mt+Juliet+Rd,+Mt.+Juliet,+TN+37122"
                  target="_blank"
                  rel="nofollow noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-3 text-[#4a8c1c] text-xs font-semibold hover:underline cursor-pointer"
                >
                  Get Directions
                  <div className="w-3 h-3 flex items-center justify-center"><i className="ri-external-link-line"></i></div>
                </a>
              </div>

              {/* Hours */}
              <div className="bg-[#f7faf4] rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 flex items-center justify-center bg-[#2D5016] rounded-lg">
                    <i className="ri-time-fill text-white text-sm"></i>
                  </div>
                  <p className="text-[#2D5016] text-xs font-bold uppercase tracking-widest">Hours of Operation</p>
                </div>
                <ul className="space-y-2">
                  {HOURS.map((h) => (
                    <li key={h.day} className="flex items-center justify-between text-sm">
                      <span className="font-medium text-gray-700">{h.day}</span>
                      <span className={h.open ? "text-[#2D5016] font-semibold" : "text-gray-400 italic"}>{h.hours}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Service Area */}
              <div className="bg-[#f7faf4] rounded-2xl p-6 border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 flex items-center justify-center bg-[#2D5016] rounded-lg">
                    <i className="ri-map-2-fill text-white text-sm"></i>
                  </div>
                  <p className="text-[#2D5016] text-xs font-bold uppercase tracking-widest">Service Area</p>
                </div>
                <p className="text-gray-600 text-sm">Nashville, Mt. Juliet, Hermitage, Old Hickory, Lebanon &amp; surrounding Middle Tennessee areas.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="bg-white pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="rounded-2xl overflow-hidden border border-gray-100" style={{ height: "480px" }}>
            <iframe
              title="A Cut Above Landscaping Location - Mt. Juliet TN"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3224.3!2d-86.5186!3d36.2001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x886455b21a24d9a7%3A0x1234567890abcdef!2s100%20N%20Mt%20Juliet%20Rd%2C%20Mt.%20Juliet%2C%20TN%2037122!5e0!3m2!1sen!2sus!4v1700000000000"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function ServiceAreaBanner() {
  return (
    <section className="py-20 bg-[#2D5016] relative overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://readdy.ai/api/search-image?query=aerial%20view%20of%20lush%20green%20grass%20lawn%20texture%2C%20dense%20healthy%20turf%2C%20natural%20green%20background%2C%20top%20down%20view%20of%20grass%20blades%2C%20vibrant%20emerald%20color%2C%20high%20resolution%20lawn%20texture&width=1920&height=600&seq=area001&orientation=landscape"
          alt=""
          className="w-full h-full object-cover object-top"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          {/* Left */}
          <div className="text-center md:text-left">
            <span className="text-[#a8d08d] text-sm font-bold uppercase tracking-widest mb-3 block">Service Area</span>
            <h2 className="text-white text-3xl md:text-4xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
              Proudly Serving Nashville<br />
              &amp; Surrounding Areas
            </h2>
            <p className="text-white/75 text-base max-w-md">
              Based in Mt. Juliet, TN, we serve the greater Nashville metropolitan area including Hermitage, Old Hickory, Lebanon, and beyond.
            </p>
          </div>

          {/* Right - Area Tags */}
          <div className="flex flex-wrap justify-center gap-3 max-w-md">
            {[
              "Nashville, TN",
              "Mt. Juliet, TN",
              "Hermitage, TN",
              "Old Hickory, TN",
              "Lebanon, TN",
              "Donelson, TN",
              "Smyrna, TN",
              "Gallatin, TN",
              "Brentwood, TN",
            ].map((area) => (
              <span
                key={area}
                className="bg-white/15 border border-white/25 text-white px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

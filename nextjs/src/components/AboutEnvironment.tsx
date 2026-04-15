"use client";

export default function AboutEnvironment() {
  return (
    <section className="px-4 py-4 space-y-4">
      {/* About Us */}
      <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
        <img
          src="https://ext.same-assets.com/1719384165/4260607541.jpeg"
          alt="Nomad team"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <h2 className="text-3xl md:text-4xl font-black mb-2 hero-text">About Us</h2>
          <p className="text-lg mb-6 hero-text">13 Years of Quality Goods</p>
          <a
            href="#"
            className="inline-block bg-white text-black font-semibold px-6 py-2.5 rounded-full hover:bg-gray-100 transition-colors btn-primary text-sm"
          >
            Learn More
          </a>
        </div>
      </div>

      {/* Environment */}
      <div className="relative rounded-3xl overflow-hidden aspect-[4/3]">
        <img
          src="https://ext.same-assets.com/1719384165/3078384636.jpeg"
          alt="Running in nature"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">
          <p className="text-base mb-1 hero-text">Our Commitment to</p>
          <h2 className="text-3xl md:text-4xl font-black mb-6 hero-text">The Environment</h2>
          <a
            href="#"
            className="inline-block bg-white text-black font-semibold px-6 py-2.5 rounded-full hover:bg-gray-100 transition-colors btn-primary text-sm"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}

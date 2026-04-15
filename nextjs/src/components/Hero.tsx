"use client";

export default function Hero() {
  return (
    <section className="relative w-full h-[500px] md:h-[600px] overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://ext.same-assets.com/1719384165/2075439108.jpeg')`,
        }}
      >
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4">
        {/* Limited Edition Badge */}
        <span className="inline-block bg-yellow-500 text-black text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wide">
          Limited Edition
        </span>

        {/* Title */}
        <p className="text-lg md:text-xl mb-2 hero-text">All-New</p>
        <h1 className="text-4xl md:text-6xl font-black mb-6 hero-text leading-tight">
          Sierra Stone<br />Rocky Point<br />Band
        </h1>

        {/* CTA Button */}
        <a
          href="#"
          className="inline-block bg-white text-black font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors btn-primary"
        >
          Shop Now
        </a>
      </div>

      {/* Chat Button */}
      <button
        type="button"
        className="absolute bottom-6 right-6 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors shadow-lg"
        aria-label="Chat"
      >
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <circle cx="6" cy="12" r="2" />
          <circle cx="12" cy="12" r="2" />
          <circle cx="18" cy="12" r="2" />
        </svg>
      </button>
    </section>
  );
}

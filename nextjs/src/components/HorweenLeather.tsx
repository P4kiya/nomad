"use client";

export default function HorweenLeather() {
  return (
    <section className="mx-4 rounded-3xl overflow-hidden">
      {/* Banner Image */}
      <div className="relative aspect-[2/1]">
        <img
          src="https://ext.same-assets.com/1719384165/199027334.jpeg"
          alt="Horween Leather"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <h2 className="text-white text-4xl md:text-6xl font-black text-center hero-text">
            Horween<sup className="text-lg md:text-2xl">®</sup><br />Leather
          </h2>
        </div>
      </div>

      {/* Lifestyle Image */}
      <div className="relative aspect-[4/5] md:aspect-[3/2]">
        <img
          src="https://ext.same-assets.com/1719384165/3162663685.jpeg"
          alt="Person using leather phone case"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="bg-white py-10 px-6 text-center">
        <h3 className="text-2xl md:text-3xl font-black mb-4">
          Leather That Gets<br />Better with Age
        </h3>
        <p className="text-gray-600 text-sm md:text-base max-w-md mx-auto mb-6">
          With everyday use, your leather will absorb marks and oils, creating a rich finish that's 100% unique to you. Whether it's Horween or Nomad leather, each piece tells a story shaped by where you've been and what you've done.
        </p>
        <a
          href="#"
          className="inline-block bg-black text-white font-semibold px-8 py-3 rounded-full hover:bg-gray-800 transition-colors btn-primary"
        >
          Learn More
        </a>
      </div>
    </section>
  );
}

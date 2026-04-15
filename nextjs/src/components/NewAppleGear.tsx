"use client";

export default function NewAppleGear() {
  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Image */}
        <div className="relative aspect-[4/3] md:aspect-[16/9]">
          <img
            src="https://ext.same-assets.com/1719384165/1450598659.jpeg"
            alt="Nomad charging adapter"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="text-center py-10 px-4">
          <p className="text-lg text-gray-600 mb-2">New Apple Gear?</p>
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Refresh Your<br />Charging Setup
          </h2>
          <a
            href="#"
            className="inline-block bg-black text-white font-semibold px-8 py-3 rounded-full hover:bg-gray-800 transition-colors btn-primary"
          >
            Shop Adapters
          </a>
        </div>
      </div>
    </section>
  );
}

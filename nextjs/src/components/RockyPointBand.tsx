"use client";

export default function RockyPointBand() {
  return (
    <section className="mx-4 my-4 rounded-3xl overflow-hidden bg-white shadow-sm">
      {/* Image */}
      <div className="relative aspect-[3/4] md:aspect-[16/10]">
        <img
          src="https://ext.same-assets.com/1719384165/4216306460.jpeg"
          alt="Rocky Point Band with Apple Watch"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="text-center py-10 px-4 bg-white">
        <p className="text-gray-600 mb-2">New Rocky Point Band</p>
        <h2 className="text-3xl md:text-4xl font-black mb-6">
          Carbon Black + Natural<br />Hardware
        </h2>
        <a
          href="#"
          className="inline-block bg-black text-white font-semibold px-8 py-3 rounded-full hover:bg-gray-800 transition-colors btn-primary"
        >
          Shop Now
        </a>
      </div>
    </section>
  );
}

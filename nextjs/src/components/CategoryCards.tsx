"use client";

const cards = [
  {
    title: "New Arrivals",
    image: "https://ext.same-assets.com/1719384165/2734478928.jpeg",
    href: "#",
  },
  {
    title: "Black Hardware",
    image: "https://ext.same-assets.com/1719384165/1550464557.jpeg",
    href: "#",
  },
];

export default function CategoryCards() {
  return (
    <section className="px-4 py-4 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Two-column grid */}
        <div className="grid grid-cols-2 gap-3 mb-3">
          {cards.map((card) => (
            <a
              key={card.title}
              href={card.href}
              className="relative aspect-square rounded-2xl overflow-hidden category-card group"
            >
              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <h3 className="text-white text-xl md:text-2xl font-bold text-center">
                  {card.title}
                </h3>
              </div>
            </a>
          ))}
        </div>

        {/* Full-width Overstock card */}
        <a
          href="#"
          className="relative block aspect-[2/1] rounded-2xl overflow-hidden category-card group"
        >
          <img
            src="https://ext.same-assets.com/1719384165/2598648952.jpeg"
            alt="Shop Overstock"
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <h3 className="text-white text-2xl md:text-3xl font-bold">
              Shop Overstock
            </h3>
          </div>
        </a>
      </div>
    </section>
  );
}

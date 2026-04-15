"use client";

const categories = [
  {
    title: "Best Sellers",
    image: "https://ext.same-assets.com/1719384165/3304200986.jpeg",
    href: "#",
  },
  {
    title: "Power",
    image: "https://ext.same-assets.com/1719384165/457638537.jpeg",
    href: "#",
  },
  {
    title: "Accessories",
    image: "https://ext.same-assets.com/1719384165/2327613604.jpeg",
    href: "#",
  },
  {
    title: "Bands",
    image: "https://ext.same-assets.com/1719384165/2907381599.png",
    href: "#",
  },
];

export default function ShopByCategory() {
  return (
    <section className="py-12 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-center mb-8">
          Shop by Category
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {categories.map((category) => (
            <a
              key={category.title}
              href={category.href}
              className="relative aspect-[4/3] rounded-2xl overflow-hidden category-card group"
            >
              <img
                src={category.image}
                alt={category.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <h3 className="text-white text-xl md:text-2xl font-bold">
                  {category.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

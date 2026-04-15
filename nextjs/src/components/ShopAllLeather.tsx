"use client";

const leatherProducts = [
  {
    title: "iPhone Cases",
    image: "https://ext.same-assets.com/1719384165/2122453094.jpeg",
    href: "#",
  },
  {
    title: "Apple Watch Bands",
    image: "https://ext.same-assets.com/1719384165/4100675501.jpeg",
    href: "#",
  },
  {
    title: "iPhone Folios",
    image: "https://ext.same-assets.com/1719384165/1351128739.jpeg",
    href: "#",
  },
  {
    title: "Wallets",
    image: "https://ext.same-assets.com/1719384165/3553005108.jpeg",
    href: "#",
  },
];

export default function ShopAllLeather() {
  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-center mb-8">
          Shop All<br />Leather
        </h2>

        <div className="grid grid-cols-2 gap-4">
          {leatherProducts.map((product) => (
            <a
              key={product.title}
              href={product.href}
              className="bg-white rounded-2xl overflow-hidden product-card"
            >
              <div className="aspect-square p-6 flex items-center justify-center bg-gray-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-bold text-sm md:text-base">{product.title}</h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

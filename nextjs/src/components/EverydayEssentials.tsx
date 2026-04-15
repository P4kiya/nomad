"use client";

interface ColorOption {
  color: string;
  name: string;
}

interface Product {
  id: number;
  name: string;
  subtitle: string;
  image: string;
  badge?: string;
  badgeColor?: string;
  colors: ColorOption[];
}

const products: Product[] = [
  {
    id: 1,
    name: "Modern Leather Case",
    subtitle: "iPhone 17 Series | Horween",
    image: "https://ext.same-assets.com/1719384165/1057005039.jpeg",
    badge: "TOP SELLER",
    badgeColor: "bg-red-500",
    colors: [
      { color: "#1a1a1a", name: "Black" },
      { color: "#8B4513", name: "Brown" },
    ],
  },
  {
    id: 2,
    name: "Modern Case",
    subtitle: "iPhone 17 Series",
    image: "https://ext.same-assets.com/1719384165/101676517.jpeg",
    badge: "SAVE 16%",
    badgeColor: "bg-green-500",
    colors: [
      { color: "#e8e8e8", name: "White" },
      { color: "#FFD700", name: "Yellow" },
      { color: "#1a1a1a", name: "Black" },
    ],
  },
  {
    id: 3,
    name: "ChargeKey",
    subtitle: "USB-C to USB-C",
    image: "https://ext.same-assets.com/1719384165/3496714072.jpeg",
    colors: [
      { color: "#FFA500", name: "Orange" },
      { color: "#1a1a1a", name: "Black" },
    ],
  },
  {
    id: 4,
    name: "Sport Band",
    subtitle: "Waterproof",
    image: "https://ext.same-assets.com/1719384165/759101723.jpeg",
    colors: [
      { color: "#1a1a1a", name: "Black" },
      { color: "#FFA500", name: "Orange" },
      { color: "#4169E1", name: "Blue" },
      { color: "#228B22", name: "Green" },
      { color: "#808080", name: "Gray" },
    ],
  },
  {
    id: 5,
    name: "Stand One",
    subtitle: "2-in-1 Charging Hub (4th gen)",
    image: "https://ext.same-assets.com/1719384165/1962942710.jpeg",
    colors: [
      { color: "#1a1a1a", name: "Black" },
      { color: "#e8e8e8", name: "White" },
    ],
  },
  {
    id: 6,
    name: "Universal Cable for Apple Watch",
    subtitle: "100W USB-C | Apple Watch",
    image: "https://ext.same-assets.com/1719384165/2080075908.jpeg",
    colors: [],
  },
];

export default function EverydayEssentials() {
  return (
    <section className="py-12 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-center mb-8">
          Everyday Essentials
        </h2>

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {products.map((product) => (
            <a
              key={product.id}
              href="#"
              className="bg-white rounded-2xl overflow-hidden product-card"
            >
              {/* Image Container */}
              <div className="relative aspect-square p-4 bg-gray-100">
                {product.badge && (
                  <span className={`absolute top-3 left-3 ${product.badgeColor} text-white text-xs font-bold px-2 py-1 rounded-full z-10`}>
                    {product.badge}
                  </span>
                )}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Product Info */}
              <div className="p-4">
                <h3 className="font-bold text-sm md:text-base">{product.name}</h3>
                <p className="text-gray-500 text-xs md:text-sm mt-1">{product.subtitle}</p>

                {/* Color Options */}
                {product.colors.length > 0 && (
                  <div className="flex gap-1.5 mt-3">
                    {product.colors.map((colorOption) => (
                      <button
                        type="button"
                        key={colorOption.name}
                        className="w-4 h-4 md:w-5 md:h-5 rounded-full border border-gray-300 color-swatch"
                        style={{ backgroundColor: colorOption.color }}
                        title={colorOption.name}
                        aria-label={colorOption.name}
                      />
                    ))}
                  </div>
                )}
              </div>
            </a>
          ))}
        </div>

        {/* Shop Bestsellers Button */}
        <div className="text-center mt-8">
          <a
            href="#"
            className="inline-block bg-black text-white font-semibold px-8 py-3 rounded-full hover:bg-gray-800 transition-colors btn-primary"
          >
            Shop Bestsellers
          </a>
        </div>
      </div>
    </section>
  );
}

"use client";

const communityPosts = [
  {
    image: "https://ext.same-assets.com/1719384165/3360204670.jpeg",
    username: "@stanitech",
  },
  {
    image: "https://ext.same-assets.com/1719384165/1539683687.jpeg",
    username: "@macmike1000",
  },
  {
    image: "https://ext.same-assets.com/1719384165/3004623941.jpeg",
    username: "@ulritech",
  },
  {
    image: "https://ext.same-assets.com/1719384165/1139394425.jpeg",
    username: "@macmike1000",
  },
];

export default function Community() {
  return (
    <section className="py-12 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-black text-center mb-8">
          From the Nomad<br />Community
        </h2>

        <div className="grid grid-cols-2 gap-3">
          {communityPosts.map((post, index) => (
            <a
              key={`${post.username}-${index}`}
              href="#"
              className="relative aspect-square rounded-2xl overflow-hidden group"
            >
              <img
                src={post.image}
                alt={`Photo by ${post.username}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-3 left-3 text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                {post.username}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

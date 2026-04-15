"use client";

import { Instagram, Facebook, Twitter } from "lucide-react";

const footerLinks = {
  Support: [
    { label: "Help Center", href: "#" },
    { label: "Shipping", href: "#" },
    { label: "Returns", href: "#" },
    { label: "Report Fraud", href: "#" },
    { label: "Contact Us", href: "#" },
  ],
  About: [
    { label: "About Us", href: "#" },
    { label: "Sustainability", href: "#" },
    { label: "Horween Leather", href: "#" },
    { label: "Careers", href: "#" },
  ],
  Sales: [
    { label: "Press & Affiliates", href: "#" },
    { label: "Where We're Sold", href: "#" },
    { label: "Wholesale", href: "#" },
    { label: "Discounted Gear", href: "#" },
  ],
  Explore: [
    { label: "Become an Ambassador", href: "#" },
    { label: "The Nomadic Blog", href: "#" },
    { label: "Wallpapers", href: "#" },
    { label: "Limited Edition", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-gray-50 pt-12 pb-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Links Grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-10">
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-bold text-sm mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-gray-600 text-sm hover:text-black transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter */}
          <div className="col-span-2 md:col-span-1">
            <p className="text-sm text-gray-600 mb-3">
              Explore with us! Sign up to receive exclusive access to product drops, company news, and more.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Email"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-l-full text-sm focus:outline-none focus:border-black"
              />
              <button
                type="button"
                className="px-4 py-2 border border-l-0 border-gray-300 rounded-r-full text-sm font-semibold hover:bg-black hover:text-white hover:border-black transition-colors"
              >
                Submit
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="text-2xl font-black">NOMAD</div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a href="#" className="hover:opacity-60 transition-opacity" aria-label="Instagram">
              <Instagram className="w-5 h-5" />
            </a>
            <a href="#" className="hover:opacity-60 transition-opacity" aria-label="Facebook">
              <Facebook className="w-5 h-5" />
            </a>
            <a href="#" className="hover:opacity-60 transition-opacity" aria-label="Twitter">
              <Twitter className="w-5 h-5" />
            </a>

            {/* Climate Neutral Badge */}
            <div className="ml-4 border border-gray-300 rounded px-2 py-1 text-xs">
              <span className="font-bold">CLIMATE</span>
              <br />
              <span>NEUTRAL</span>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>2026 Nomad<sup>®</sup> Goods, Inc. All rights reserved.</p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <span className="border border-gray-300 rounded px-2 py-1">$ USD</span>
            <a href="#" className="hover:text-black">Manage Cookies</a>
            <span>|</span>
            <a href="#" className="hover:text-black">Privacy</a>
            <span>|</span>
            <a href="#" className="hover:text-black">Terms</a>
            <span>|</span>
            <a href="#" className="hover:text-black">Payment</a>
            <span>|</span>
            <a href="#" className="hover:text-black">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

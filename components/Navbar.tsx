"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-brand-brown/95 backdrop-blur-sm shadow-lg"
          : "bg-brand-brown"
      }`}
    >
      <div className="w-full px-6 sm:px-10">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <Image
              src="/logo.png"
              alt="Roots & Razors Barbershop"
              width={48}
              height={48}
              className="rounded-sm object-contain"
            />
            <span className="font-serif text-brand-cream text-lg sm:text-xl leading-tight hidden sm:block">
              Roots &amp; Razors
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm tracking-widest uppercase transition-colors duration-200 ${
                  pathname === link.href
                    ? "text-brand-gold"
                    : "text-brand-cream hover:text-brand-gold"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/book"
              className="bg-brand-gold text-brand-brown text-sm font-semibold tracking-widest uppercase px-5 py-2 rounded transition-colors duration-200 hover:bg-brand-gold-light"
            >
              Book Now
            </Link>
          </nav>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <span
              className={`block h-0.5 w-6 bg-brand-cream transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-2" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-brand-cream transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-brand-cream transition-all duration-300 ${
                menuOpen ? "-rotate-45 -translate-y-2" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          menuOpen ? "max-h-64 border-t border-brand-cream/10" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col px-4 py-4 gap-4 bg-brand-brown">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm tracking-widest uppercase py-1 transition-colors ${
                pathname === link.href
                  ? "text-brand-gold"
                  : "text-brand-cream hover:text-brand-gold"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/book"
            className="bg-brand-gold text-brand-brown text-sm font-semibold tracking-widest uppercase px-5 py-2.5 rounded text-center mt-1"
          >
            Book Now
          </Link>
        </nav>
      </div>
    </header>
  );
}

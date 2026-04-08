import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-brand-brown text-brand-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Logo & Tagline */}
          <div className="flex flex-col items-start gap-4">
            <Image
              src="/logo.png"
              alt="Roots & Razors Barbershop"
              width={80}
              height={80}
              className="object-contain"
            />
            <p className="text-brand-cream/70 text-sm leading-relaxed max-w-xs">
              Classic Cuts. Modern Style. Welcoming Environment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-brand-gold text-lg mb-4">Quick Links</h3>
            <nav className="flex flex-col gap-2">
              <Link href="/" className="text-brand-cream/70 hover:text-brand-gold text-sm transition-colors">Home</Link>
              <Link href="/about" className="text-brand-cream/70 hover:text-brand-gold text-sm transition-colors">About</Link>
              <Link href="/contact" className="text-brand-cream/70 hover:text-brand-gold text-sm transition-colors">Contact</Link>
              <Link href="/book" className="text-brand-gold hover:text-brand-gold-light text-sm transition-colors font-semibold">Book an Appointment</Link>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-brand-gold text-lg mb-4">Find Us</h3>
            <div className="flex flex-col gap-2 text-sm text-brand-cream/70">
              <p>1266 Duanesburg Rd (Side of Building)</p>
              <p>Rotterdam, NY</p>
              <a href="tel:5187045520" className="hover:text-brand-gold transition-colors mt-1">
                (518) 704-5520
              </a>
              <a href="mailto:Rootsandrazors518@gmail.com" className="hover:text-brand-gold transition-colors">
                Rootsandrazors518@gmail.com
              </a>
              <a
                href="https://www.facebook.com/Rootsandrazors"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-brand-gold transition-colors mt-1 flex items-center gap-1"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
                Facebook
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-brand-cream/10 mt-10 pt-6 text-center text-xs text-brand-cream/40">
          © {new Date().getFullYear()} Roots &amp; Razors Barbershop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

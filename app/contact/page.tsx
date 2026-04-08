import Image from "next/image";
import Link from "next/link";

const hours = [
  { day: "Monday", time: "10:00 AM – 6:00 PM" },
  { day: "Tuesday", time: "10:00 AM – 5:00 PM" },
  { day: "Wednesday", time: "10:00 AM – 6:00 PM" },
  { day: "Thursday", time: "10:00 AM – 6:00 PM" },
  { day: "Friday", time: "10:00 AM – 6:00 PM" },
  { day: "Saturday", time: "10:00 AM – 6:00 PM" },
  { day: "Sunday", time: "Closed", closed: true },
];

export default function ContactPage() {
  return (
    <>
      {/* ── PAGE HEADER ── */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 bg-brand-brown overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image src="/shop-1.png" alt="" fill sizes="100vw" className="object-cover object-center" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <p className="text-brand-gold tracking-widest uppercase text-xs mb-3 opacity-0-init animate-fadeIn">
            Get in Touch
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-brand-cream opacity-0-init animate-fadeInUp delay-200">
            Contact Us
          </h1>
          <div className="w-16 h-px bg-brand-gold mx-auto mt-5 opacity-0-init animate-fadeIn delay-400" />
          <p className="text-brand-cream/70 mt-5 text-base max-w-md mx-auto opacity-0-init animate-fadeInUp delay-400">
            Stop by, give us a call, or send us a message. Walk-ins are always welcome.
          </p>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="bg-brand-dark py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-12">

          {/* Contact Info */}
          <div className="opacity-0-init animate-fadeInUp">
            <h2 className="font-serif text-2xl text-brand-gold mb-5">Contact Info</h2>
            <div className="flex flex-col gap-4">

              <a
                href="https://maps.google.com/?q=1266+Duanesburg+Rd+Rotterdam+NY"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 group"
              >
                <div className="w-9 h-9 rounded bg-brand-gold/10 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-brand-gold/20 transition-colors">
                  <svg className="w-4 h-4 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <p className="text-brand-cream/90 group-hover:text-brand-gold transition-colors text-sm leading-relaxed">
                  1266 Duanesburg Rd (Side of Building)<br />Rotterdam, NY
                </p>
              </a>

              <a href="tel:5187045520" className="flex items-center gap-3 group">
                <div className="w-9 h-9 rounded bg-brand-gold/10 flex items-center justify-center shrink-0 group-hover:bg-brand-gold/20 transition-colors">
                  <svg className="w-4 h-4 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <span className="text-brand-cream/90 group-hover:text-brand-gold transition-colors text-sm">
                  (518) 704-5520
                </span>
              </a>

              <a href="mailto:Rootsandrazors518@gmail.com" className="flex items-center gap-3 group">
                <div className="w-9 h-9 rounded bg-brand-gold/10 flex items-center justify-center shrink-0 group-hover:bg-brand-gold/20 transition-colors">
                  <svg className="w-4 h-4 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <span className="text-brand-cream/90 group-hover:text-brand-gold transition-colors text-sm break-all">
                  Rootsandrazors518@gmail.com
                </span>
              </a>

              <a
                href="https://www.facebook.com/Rootsandrazors"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 group"
              >
                <div className="w-9 h-9 rounded bg-brand-gold/10 flex items-center justify-center shrink-0 group-hover:bg-brand-gold/20 transition-colors">
                  <svg className="w-4 h-4 text-brand-gold" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </div>
                <span className="text-brand-cream/90 group-hover:text-brand-gold transition-colors text-sm">
                  Follow us on Facebook
                </span>
              </a>
            </div>
          </div>

          {/* Hours */}
          <div className="opacity-0-init animate-fadeInUp delay-200">
            <h2 className="font-serif text-2xl text-brand-gold mb-5">Hours</h2>
            <div className="divide-y divide-brand-cream/5">
              {hours.map((h) => (
                <div key={h.day} className="flex justify-between py-3">
                  <span className={`text-sm ${h.closed ? "text-brand-muted" : "text-brand-cream/80"}`}>
                    {h.day}
                  </span>
                  <span className={`text-sm ${h.closed ? "text-brand-muted italic" : "text-brand-cream/80"}`}>
                    {h.time}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className="opacity-0-init animate-fadeInUp delay-400">
            <h2 className="font-serif text-2xl text-brand-gold mb-5">Find Us</h2>
            <div className="rounded-lg overflow-hidden border border-brand-cream/10">
              <iframe
                title="Roots & Razors Barbershop location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2939.8!2d-74.0!3d42.8!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89de0b1c4e1e8b3f%3A0x0!2s1266+Duanesburg+Rd%2C+Rotterdam%2C+NY+12306!5e0!3m2!1sen!2sus!4v1234567890"
                width="100%"
                height="280"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href="https://maps.google.com/?q=1266+Duanesburg+Rd+Rotterdam+NY+12306"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-xs text-brand-gold hover:text-brand-gold-light underline underline-offset-4 transition-colors"
            >
              Open in Google Maps →
            </a>
          </div>

          {/* Book CTA */}
          <div className="opacity-0-init animate-fadeInUp delay-600 text-center pt-4 border-t border-brand-cream/10">
            <p className="text-brand-cream/60 text-sm mb-5">Ready to get in the chair?</p>
            <Link
              href="/book"
              className="inline-block bg-brand-gold text-brand-brown font-semibold tracking-widest uppercase px-10 py-3.5 rounded text-sm transition-colors hover:bg-brand-gold-light"
            >
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

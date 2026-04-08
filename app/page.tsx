import Image from "next/image";
import Link from "next/link";
import WorkCarousel from "@/components/WorkCarousel";

const services = [
  { name: "Men's Haircut", price: "$30" },
  { name: "Men's Haircut W/ Beard", price: "$40" },
  { name: "Kid's Haircut", note: "Under 15", price: "$25" },
  { name: "Seniors Haircut", note: "Over 55", price: "$23" },
  { name: "Beard Trim", price: "$15" },
  { name: "Hot Towel Shave", price: "$25" },
];

const hours = [
  { day: "Monday", time: "10:00 AM – 6:00 PM" },
  { day: "Tuesday", time: "10:00 AM – 5:00 PM" },
  { day: "Wednesday", time: "10:00 AM – 6:00 PM" },
  { day: "Thursday", time: "10:00 AM – 6:00 PM" },
  { day: "Friday", time: "10:00 AM – 6:00 PM" },
  { day: "Saturday", time: "10:00 AM – 6:00 PM" },
  { day: "Sunday", time: "Closed", closed: true },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <Image
          src="/shop-2.png"
          alt="Roots & Razors Barbershop interior"
          fill
          sizes="100vw"
          className="object-cover object-center"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-brand-darker/75" />

        <div className="relative z-10 flex flex-col items-center text-center px-4 gap-6">
          <Image
            src="/logo.png"
            alt="Roots & Razors Barbershop Logo"
            width={160}
            height={160}
            className="object-contain drop-shadow-2xl opacity-0-init animate-fadeIn"
            priority
          />
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-brand-cream leading-tight opacity-0-init animate-fadeInUp delay-200">
            Roots &amp; Razors
            <span className="block text-brand-gold text-2xl sm:text-3xl mt-2 font-normal tracking-widest uppercase text-sm">
              Barbershop
            </span>
          </h1>
          <p className="text-brand-cream/80 text-lg sm:text-xl tracking-wide max-w-md opacity-0-init animate-fadeInUp delay-400">
            Classic Cuts. Modern Style. Welcoming Environment.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-2 opacity-0-init animate-fadeInUp delay-600">
            <Link
              href="/book"
              className="bg-brand-gold text-brand-brown font-semibold tracking-widest uppercase px-8 py-3.5 rounded text-sm transition-colors hover:bg-brand-gold-light"
            >
              Book an Appointment
            </Link>
            <a
              href="tel:5187045520"
              className="border border-brand-cream/40 text-brand-cream hover:border-brand-gold hover:text-brand-gold font-semibold tracking-widest uppercase px-8 py-3.5 rounded text-sm transition-colors"
            >
              (518) 704-5520
            </a>
          </div>
          <p className="text-brand-cream/50 text-sm opacity-0-init animate-fadeIn delay-800">Rotterdam, NY · Just Opened April 2026</p>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-brand-cream/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="bg-brand-dark py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-brand-gold tracking-widest uppercase text-xs mb-2">What We Offer</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-brand-cream">Services &amp; Pricing</h2>
            <div className="w-16 h-px bg-brand-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s) => (
              <div
                key={s.name}
                className="bg-brand-card border border-brand-cream/5 rounded-lg px-6 py-5 flex items-center justify-between hover:border-brand-gold/30 transition-colors group"
              >
                <div>
                  <p className="text-brand-cream font-medium group-hover:text-brand-gold transition-colors">
                    {s.name}
                  </p>
                  {s.note && (
                    <p className="text-brand-muted text-xs mt-0.5">{s.note}</p>
                  )}
                </div>
                <span className="font-serif text-2xl text-brand-gold">{s.price}</span>
              </div>
            ))}
          </div>

          <p className="text-center text-brand-muted text-sm mt-8">
            ✦ Cash &amp; Military / First Responder Discounts Available ✦
          </p>
        </div>
      </section>

      {/* ── HAIRCUT SHOWCASE ── */}
      <section id="our-work" className="bg-brand-darker py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-brand-gold tracking-widest uppercase text-xs mb-2">Fresh Cuts, Every Time</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-brand-cream">Our Work</h2>
            <div className="w-16 h-px bg-brand-gold mx-auto mt-4" />
            <p className="text-brand-muted text-sm mt-4">
              Real photos coming soon — stop by and see the results for yourself.
            </p>
          </div>

          <div className="pb-10">
            <WorkCarousel />
          </div>
        </div>
      </section>

      {/* ── HOURS ── */}
      <section id="hours" className="bg-brand-cream py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-brand-gold tracking-widest uppercase text-xs mb-2">We&apos;re Open</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-brand-brown">Hours of Operation</h2>
            <div className="w-16 h-px bg-brand-gold mx-auto mt-4" />
          </div>

          <div className="divide-y divide-brand-brown/10">
            {hours.map((h) => (
              <div
                key={h.day}
                className="flex justify-between items-center py-4"
              >
                <span className={`font-medium ${h.closed ? "text-brand-brown/40" : "text-brand-brown"}`}>
                  {h.day}
                </span>
                <span className={`text-sm ${h.closed ? "text-brand-brown/40 italic" : "text-brand-brown"}`}>
                  {h.time}
                </span>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/book"
              className="inline-block bg-brand-brown text-brand-cream font-semibold tracking-widest uppercase px-8 py-3.5 rounded text-sm transition-colors hover:bg-brand-brown/80"
            >
              Book Your Visit
            </Link>
          </div>
        </div>
      </section>

      {/* ── GALLERY STRIP ── */}
      <section id="gallery" className="bg-brand-darker py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-brand-gold tracking-widest uppercase text-xs mb-2">Inside the Shop</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-brand-cream">The Space</h2>
            <div className="w-16 h-px bg-brand-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden group">
              <Image
                src="/shop-1.png"
                alt="Roots & Razors Barbershop interior"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden group">
              <Image
                src="/shop-2.png"
                alt="Roots & Razors Barbershop chairs and logo"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── BOOKING CTA BANNER ── */}
      <section className="bg-brand-brown py-16 px-4 sm:px-6 text-center">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-5">
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream">
            Ready for a Fresh Cut?
          </h2>
          <p className="text-brand-cream/70 text-base">
            Walk-ins welcome — or book ahead to lock in your spot.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/book"
              className="bg-brand-gold text-brand-brown font-semibold tracking-widest uppercase px-8 py-3.5 rounded text-sm transition-colors hover:bg-brand-gold-light"
            >
              Book an Appointment
            </Link>
            <a
              href="https://www.facebook.com/Rootsandrazors"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-brand-cream/40 text-brand-cream hover:border-brand-gold hover:text-brand-gold font-semibold tracking-widest uppercase px-8 py-3.5 rounded text-sm transition-colors"
            >
              Follow on Facebook
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

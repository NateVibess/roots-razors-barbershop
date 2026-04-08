import Image from "next/image";
import Link from "next/link";

const values = [
  {
    icon: "✂",
    title: "Classic Cuts",
    desc: "We specialize in timeless barbershop techniques — clean fades, sharp lines, and precise finishes that never go out of style.",
  },
  {
    icon: "◈",
    title: "Modern Style",
    desc: "We stay current with trends so you can walk out looking fresh, whether you want something traditional or contemporary.",
  },
  {
    icon: "♡",
    title: "Welcoming Environment",
    desc: "Roots & Razors is a place where everyone feels at home. Expect a relaxed atmosphere, great conversation, and zero pretension.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── PAGE HEADER ── */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 bg-brand-brown overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image src="/shop-2.png" alt="" fill sizes="100vw" className="object-cover object-center" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <p className="text-brand-gold tracking-widest uppercase text-xs mb-3 opacity-0-init animate-fadeIn">
            Our Story
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-brand-cream opacity-0-init animate-fadeInUp delay-200">
            About Us
          </h1>
          <div className="w-16 h-px bg-brand-gold mx-auto mt-5 opacity-0-init animate-fadeIn delay-400" />
        </div>
      </section>

      {/* ── STORY ── */}
      <section className="bg-brand-dark py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden opacity-0-init animate-fadeInUp delay-200">
            <Image
              src="/shop-1.png"
              alt="Inside Roots & Razors Barbershop"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>
          <div className="flex flex-col gap-6 opacity-0-init animate-fadeInUp delay-400">
            <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream">
              Where Community Meets the Chair
            </h2>
            <div className="w-12 h-px bg-brand-gold" />
            <p className="text-brand-cream/70 leading-relaxed">
              Roots &amp; Razors Barbershop opened its doors in April 2026 right here in Rotterdam, NY,
              with one simple mission: to bring a high-quality, welcoming barbershop experience to the
              community.
            </p>
            <p className="text-brand-cream/70 leading-relaxed">
              Whether you&apos;re coming in for your first haircut or you&apos;re a regular who knows
              exactly what you want, you&apos;ll always leave looking sharp and feeling good. We take
              pride in every cut, every line, and every conversation.
            </p>
            <p className="text-brand-cream/70 leading-relaxed">
              Located at 1266 Duanesburg Rd (side of the building), we&apos;re easy to find and even
              easier to come back to.
            </p>
            <Link
              href="/book"
              className="inline-block self-start bg-brand-gold text-brand-brown font-semibold tracking-widest uppercase px-7 py-3 rounded text-sm transition-colors hover:bg-brand-gold-light"
            >
              Book an Appointment
            </Link>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="bg-brand-cream py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14 opacity-0-init animate-fadeInUp">
            <p className="text-brand-gold tracking-widest uppercase text-xs mb-2">What We Stand For</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-brand-brown">Our Philosophy</h2>
            <div className="w-16 h-px bg-brand-gold mx-auto mt-4" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 opacity-0-init animate-fadeInUp delay-200">
            {values.map((v) => (
              <div key={v.title} className="flex flex-col items-center text-center gap-4 p-6">
                <div className="w-14 h-14 rounded-full bg-brand-brown flex items-center justify-center text-brand-cream text-2xl">
                  {v.icon}
                </div>
                <h3 className="font-serif text-xl text-brand-brown">{v.title}</h3>
                <p className="text-brand-brown/70 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="bg-brand-darker py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 opacity-0-init animate-fadeInUp">
            <p className="text-brand-gold tracking-widest uppercase text-xs mb-2">Take a Look</p>
            <h2 className="font-serif text-4xl sm:text-5xl text-brand-cream">The Shop</h2>
            <div className="w-16 h-px bg-brand-gold mx-auto mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 opacity-0-init animate-fadeInUp delay-200">
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden group">
              <Image
                src="/shop-1.png"
                alt="Roots & Razors interior — barber stations"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="relative aspect-[4/3] rounded-lg overflow-hidden group">
              <Image
                src="/shop-2.png"
                alt="Roots & Razors interior — waiting area and logo"
                fill
                sizes="(max-width: 640px) 100vw, 50vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-brand-brown py-16 px-4 sm:px-6 text-center">
        <div className="max-w-2xl mx-auto flex flex-col items-center gap-5 opacity-0-init animate-fadeIn delay-200">
          <h2 className="font-serif text-3xl sm:text-4xl text-brand-cream">Come See Us</h2>
          <p className="text-brand-cream/70">
            1266 Duanesburg Rd (Side of Building) · Rotterdam, NY
          </p>
          <Link
            href="/book"
            className="bg-brand-gold text-brand-brown font-semibold tracking-widest uppercase px-8 py-3.5 rounded text-sm transition-colors hover:bg-brand-gold-light"
          >
            Book an Appointment
          </Link>
        </div>
      </section>
    </>
  );
}

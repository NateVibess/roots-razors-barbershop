import type { Metadata } from "next";
import Image from "next/image";
import BookingForm from "@/components/BookingForm";

export const metadata: Metadata = {
  title: "Book an Appointment | Roots & Razors Barbershop",
  description: "Request an appointment at Roots & Razors Barbershop in Rotterdam, NY. We'll confirm your spot within 24 hours.",
};

export default function BookPage() {
  return (
    <>
      {/* ── PAGE HEADER ── */}
      <section className="relative pt-32 pb-16 px-4 sm:px-6 bg-brand-brown overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Image src="/shop-2.png" alt="" fill sizes="100vw" className="object-cover object-center" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center">
          <p className="text-brand-gold tracking-widest uppercase text-xs mb-3 opacity-0-init animate-fadeIn">
            Roots &amp; Razors Barbershop
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-brand-cream opacity-0-init animate-fadeInUp delay-200">
            Book an Appointment
          </h1>
          <div className="w-16 h-px bg-brand-gold mx-auto mt-5 opacity-0-init animate-fadeIn delay-400" />
          <p className="text-brand-cream/70 mt-5 text-base max-w-md mx-auto opacity-0-init animate-fadeInUp delay-400">
            Fill out the form below and we&apos;ll confirm your spot within 24 hours.
            Walk-ins are always welcome too.
          </p>
        </div>
      </section>

      {/* ── BOOKING FORM ── */}
      <section className="bg-brand-dark py-20 px-4 sm:px-6">
        <div className="max-w-2xl mx-auto opacity-0-init animate-fadeInUp delay-200">
          <BookingForm />
        </div>
      </section>
    </>
  );
}

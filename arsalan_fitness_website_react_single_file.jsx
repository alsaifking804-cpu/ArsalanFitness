import React from "react";
import { motion } from "framer-motion";
import {
  Menu,
  X,
  Phone,
  Instagram,
  Facebook,
  MapPin,
  Clock,
  Dumbbell,
  User,
} from "lucide-react";

// Single-file React component for a modern gym landing page.
// Tailwind CSS utility classes assumed available.
// Replace image placeholders in /assets or point to your CDN/Unsplash images.

export default function ArsalanFitnessSite() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-neutral-900 to-black text-white antialiased">
      {/* NAV */}
      <header className="fixed w-full z-40">
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-md bg-red-600 flex items-center justify-center shadow-2xl">
              {/* Logo placeholder — replace with <img src="/assets/logo.png" /> */}
              <span className="font-bold tracking-wide">AF</span>
            </div>
            <div className="hidden md:block">
              <ul className="flex gap-8 items-center text-sm opacity-90">
                <li className="hover:text-red-500 cursor-pointer">Home</li>
                <li className="hover:text-red-500 cursor-pointer">Classes</li>
                <li className="hover:text-red-500 cursor-pointer">Trainers</li>
                <li className="hover:text-red-500 cursor-pointer">Gallery</li>
                <li className="hover:text-red-500 cursor-pointer">Contact</li>
              </ul>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3 bg-neutral-900/40 px-3 py-2 rounded-full">
              <Phone size={16} /> <span className="text-sm">+91 90000 00000</span>
            </div>
            <button className="hidden md:inline-block bg-red-600 hover:bg-red-700 px-4 py-2 rounded-2xl font-semibold shadow-lg">
              Join Now
            </button>
            <div className="md:hidden">
              <button aria-label="menu" className="p-2 rounded-md bg-neutral-800/60">
                <Menu size={18} />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <main className="pt-28">
        <section className="relative overflow-hidden">
          <div className="absolute inset-0">
            {/* Replace this gradient overlay with a cinematic 4K hero image of the gym */}
            <div className="w-full h-full bg-[url('/assets/gym-hero-4k.jpg')] bg-cover bg-center opacity-90"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-6 py-28 flex flex-col md:flex-row items-center gap-10">
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="w-full md:w-1/2"
            >
              <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
                Arsalan Fitness
                <span className="text-red-500"> — Power. Discipline. Results.</span>
              </h1>
              <p className="mt-6 text-lg md:text-xl text-neutral-300 max-w-xl">
                A premium high-energy training environment for serious progress — strength, cardio,
                and functional fitness programs led by elite trainers. Step in. Transform.
              </p>

              <div className="mt-8 flex gap-4 items-center">
                <a className="inline-flex items-center gap-3 bg-red-600 hover:bg-red-700 px-5 py-3 rounded-2xl font-semibold shadow-2xl">
                  Join a Free Trial
n                </a>
                <a className="inline-flex items-center gap-2 border border-neutral-700 px-4 py-2 rounded-2xl text-sm">
                  View Classes
                </a>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-4 max-w-md">
                <div className="flex items-start gap-3">
                  <div className="p-3 rounded-md bg-neutral-800/50">
                    <Dumbbell />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">Strength Programs</div>
                    <div className="text-xs text-neutral-400">Powerlifting • Hypertrophy • Olympic</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-3 rounded-md bg-neutral-800/50">
                    <Clock />
                  </div>
                  <div>
                    <div className="text-sm font-semibold">24/7 Access</div>
                    <div className="text-xs text-neutral-400">Flexible timings for every schedule</div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="w-full md:w-1/2"
            >
              {/* Right column: cinematic photo mockups / staff T-shirt / logo placements */}
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-neutral-800/60">
                <img
                  src="/assets/hero-action.jpg"
                  alt="Arsalan Fitness - training"
                  className="w-full h-96 object-cover"
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* WHY US / FEATURES */}
        <section className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-neutral-900/40 rounded-2xl border border-neutral-800">
              <h3 className="font-bold text-lg">Cinematic Environment</h3>
              <p className="mt-2 text-sm text-neutral-300">A premium interior with dramatic lighting, mirrors, and a powerful brand presence.</p>
            </div>

            <div className="p-6 bg-neutral-900/40 rounded-2xl border border-neutral-800">
              <h3 className="font-bold text-lg">Expert Trainers</h3>
              <p className="mt-2 text-sm text-neutral-300">Elite coaches delivering structured programs and one-on-one coaching.</p>
            </div>

            <div className="p-6 bg-neutral-900/40 rounded-2xl border border-neutral-800">
              <h3 className="font-bold text-lg">Top-tier Equipment</h3>
              <p className="mt-2 text-sm text-neutral-300">Commercial-grade machines, racks, and free weights.</p>
            </div>
          </div>
        </section>

        {/* Trainers */}
        <section id="trainers" className="max-w-7xl mx-auto px-6 py-10">
          <h2 className="text-2xl font-bold">Meet the Trainers</h2>
          <p className="text-neutral-400 mt-2 max-w-2xl">Certified, experienced, and results-driven coaches ready to work with you.</p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {[
              { name: "Arsalan Khan", role: "Head Coach", img: "/assets/trainer1.jpg" },
              { name: "Maya R.", role: "Strength Coach", img: "/assets/trainer2.jpg" },
              { name: "Rohit S.", role: "Conditioning", img: "/assets/trainer3.jpg" },
            ].map((t) => (
              <div key={t.name} className="bg-neutral-900/40 p-4 rounded-2xl border border-neutral-800">
                <img src={t.img} alt={t.name} className="w-full h-48 object-cover rounded-xl" />
                <div className="mt-3">
                  <div className="font-semibold">{t.name}</div>
                  <div className="text-xs text-neutral-400">{t.role}</div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button className="flex-1 border border-neutral-700 px-3 py-2 rounded-lg text-sm">Book</button>
                  <button className="flex-1 bg-red-600 px-3 py-2 rounded-lg text-sm">Profile</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section id="gallery" className="max-w-7xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-bold">Gallery</h2>
          <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
            {new Array(8).fill(0).map((_, i) => (
              <div key={i} className="rounded-xl overflow-hidden border border-neutral-800/60">
                <img src={`/assets/gallery-${i + 1}.jpg`} alt={`gym ${i}`} className="w-full h-40 object-cover" />
              </div>
            ))}
          </div>
        </section>

        {/* Class Schedule */}
        <section id="classes" className="max-w-5xl mx-auto px-6 py-12">
          <h2 className="text-2xl font-bold">Weekly Classes</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-neutral-900/40 border border-neutral-800">
              <div className="font-semibold">Strength & Power</div>
              <div className="text-sm text-neutral-400 mt-2">Mon, Wed, Fri — 6:00 AM</div>
            </div>
            <div className="p-4 rounded-2xl bg-neutral-900/40 border border-neutral-800">
              <div className="font-semibold">HIIT</div>
              <div className="text-sm text-neutral-400 mt-2">Tue, Thu — 7:00 PM</div>
            </div>
            <div className="p-4 rounded-2xl bg-neutral-900/40 border border-neutral-800">
              <div className="font-semibold">Functional Training</div>
              <div className="text-sm text-neutral-400 mt-2">Sat — 9:00 AM</div>
            </div>
          </div>
        </section>

        {/* CTA strip */}
        <section className="max-w-7xl mx-auto px-6 py-12">
          <div className="rounded-2xl p-8 bg-gradient-to-r from-neutral-900/60 to-red-950/20 border border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="text-2xl font-bold">Ready to Transform?</div>
              <div className="text-neutral-300 mt-2">Claim your free trial and meet your coach.</div>
            </div>
            <div className="flex gap-4">
              <button className="bg-red-600 px-6 py-3 rounded-2xl font-semibold">Start Free Trial</button>
              <button className="border border-neutral-700 px-6 py-3 rounded-2xl">Contact Us</button>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="max-w-4xl mx-auto px-6 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div>
              <h3 className="text-2xl font-bold">Location & Hours</h3>
              <div className="mt-4 text-neutral-300">
                <div className="flex items-center gap-3"><MapPin /> 123 Fitness Ave, Your City</div>
                <div className="flex items-center gap-3 mt-2"><Clock /> Mon — Sun: 5:00 AM — 11:00 PM</div>
                <div className="flex items-center gap-3 mt-2"><Phone /> +91 90000 00000</div>
              </div>

              <div className="mt-6">
                <h4 className="font-semibold">Follow Us</h4>
                <div className="flex gap-3 mt-3">
                  <div className="p-2 rounded-md bg-neutral-800/40"><Instagram /></div>
                  <div className="p-2 rounded-md bg-neutral-800/40"><Facebook /></div>
                </div>
              </div>
            </div>

            <form className="bg-neutral-900/40 rounded-2xl p-6 border border-neutral-800">
              <label className="block text-sm text-neutral-300">Name</label>
              <input className="w-full mt-2 p-3 rounded-lg bg-neutral-900/20 border border-neutral-800" placeholder="Your name" />

              <label className="block text-sm text-neutral-300 mt-4">Email</label>
              <input className="w-full mt-2 p-3 rounded-lg bg-neutral-900/20 border border-neutral-800" placeholder="you@email.com" />

              <label className="block text-sm text-neutral-300 mt-4">Message</label>
              <textarea className="w-full mt-2 p-3 rounded-lg bg-neutral-900/20 border border-neutral-800" rows={4} placeholder="How can we help?" />

              <div className="mt-4 flex gap-3">
                <button className="bg-red-600 px-4 py-2 rounded-2xl font-semibold">Send Message</button>
                <button type="button" className="border border-neutral-700 px-4 py-2 rounded-2xl">Call</button>
              </div>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-neutral-800/60">
          <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-red-600 flex items-center justify-center font-bold">AF</div>
              <div>
                <div className="font-semibold">Arsalan Fitness</div>
                <div className="text-xs text-neutral-400">© {new Date().getFullYear()} Arsalan Fitness</div>
              </div>
            </div>

            <div className="text-sm text-neutral-400">Designed to inspire — cinematic lighting, premium equipment, real results.</div>
          </div>
        </footer>
      </main>
    </div>
  );
}

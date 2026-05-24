import Image from "next/image";
import Reveal from "./components/Reveal";

const workPhotos = [
  { src: "/work-1.jpg", alt: "Highlights and color by Parisa Mousavi" },
  { src: "/work-2.jpg", alt: "Blowout and styling by Parisa Mousavi" },
  { src: "/work-3.jpg", alt: "Sleek blunt cut by Parisa Mousavi" },
];

const services = [
  {
    name: "Haircuts",
    desc: "Personalized cuts for women, men, and kids. Layered, curly, fine, or thick — every style starts with a conversation about your hair type and face shape.",
  },
  {
    name: "Color & Highlights",
    desc: "Full color, partial and full highlights, color correction. Healthy, dimensional, flattering — never one-size-fits-all.",
  },
  {
    name: "Balayage",
    desc: "Hand-painted, lived-in highlights that grow out beautifully. Tailored to your base tone and skin undertone.",
  },
  {
    name: "Hair Treatments",
    desc: "Keratin, deep conditioning, and bond-repair treatments that leave hair soft, glossy, and genuinely healthier.",
  },
  {
    name: "Bridal & Special Occasion",
    desc: "Wedding day hair, event styling, blowouts, curls. Trusted by clients who are picky about their big day.",
  },
  {
    name: "Brows & Threading",
    desc: "Precise brow shaping and threading that complements your face — not a template.",
  },
  {
    name: "Facials",
    desc: "Relaxing, results-driven facials with Maryam. Gentle, thorough, and tailored to your skin.",
  },
  {
    name: "Microdermabrasion",
    desc: "Brightening, resurfacing treatments for smoother, glowing skin — visible results from the first session.",
  },
];

const reviews = [
  {
    quote:
      "I cannot say enough wonderful things about Parisa Mousavi Beauty Salon. The experience was nothing short of magical.",
    name: "Sandra Witty",
  },
  {
    quote:
      "The haircut she gave me is truly the best I've had in 8 years of living in Canada. I've already received so many compliments.",
    name: "Roopa Kikkeri",
  },
  {
    quote:
      "One of the best haircuts I've ever paid for. She listened carefully and the result exceeded what I expected.",
    name: "Maral",
  },
  {
    quote:
      "After years of searching for an amazing stylist… I had the best experience today at Parisa Mousavi Beauty Salon.",
    name: "Terri Dingwall",
  },
  {
    quote:
      "Very experienced with cutting fine and thin hair, which is a very specialized skill. Modern, clean, and stylish salon.",
    name: "Michelle O'Brien",
  },
  {
    quote:
      "I had an amazing facial with Maryam. Professional, gentle, and incredibly skilled. The calm atmosphere made it perfect.",
    name: "Vi Mos",
  },
];

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-cream text-ink">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-cream/85 backdrop-blur-md border-b border-ink/5">
        <div className="mx-auto max-w-6xl px-6 h-20 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <Image
              src="/logo.jpg"
              alt="Parisa Mousavi Beauty Salon"
              width={48}
              height={48}
              className="h-12 w-12 object-contain"
              priority
            />
            <span className="hidden sm:block text-sm tracking-[0.18em] uppercase font-medium">
              Parisa Mousavi
            </span>
          </a>
          <div className="flex items-center gap-8">
            <nav className="hidden md:flex items-center gap-8 text-sm">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="nav-link text-ink/70 hover:text-ink"
                >
                  {l.label}
                </a>
              ))}
            </nav>
            <a
              href="#visit"
              className="btn inline-flex items-center rounded-full bg-ink text-cream px-5 py-2.5 text-sm font-medium hover:bg-ink/85"
            >
              Book
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section
        id="top"
        className="relative flex min-h-[calc(100vh-5rem)] items-center overflow-hidden"
      >
        {/* Decorative top-left + top-right meta */}
        <div className="absolute top-10 left-6 md:left-10 hidden sm:block text-[10px] tracking-[0.28em] uppercase text-taupe/80">
          Est. Newmarket
        </div>
        <div className="absolute top-10 right-6 md:right-10 hidden sm:block text-[10px] tracking-[0.28em] uppercase text-taupe/80">
          By appointment
        </div>

        <div className="mx-auto max-w-6xl px-6 w-full text-center">
          <Reveal>
            <p className="text-[11px] tracking-[0.32em] uppercase text-taupe mb-10 md:mb-14">
              Beauty Salon — Hair · Color · Skincare
            </p>

            <h1 className="font-serif font-normal leading-[0.9] tracking-[-0.02em] text-[clamp(3.75rem,14vw,11rem)]">
              Parisa
              <br />
              <span className="italic">Mousavi</span>
            </h1>

            <div
              aria-hidden
              className="mx-auto mt-12 md:mt-14 h-px w-12 bg-ink/25"
            />

            <p className="mt-8 text-base md:text-lg text-ink/65 max-w-md mx-auto leading-relaxed">
              A warm, modern salon where every cut, color, and treatment
              starts with listening.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
              <a
                href="#visit"
                className="btn inline-flex items-center rounded-full bg-ink text-cream px-7 py-3.5 text-sm font-medium hover:bg-ink/85"
              >
                Book an appointment
              </a>
              <a href="#services" className="nav-link text-sm font-medium">
                See services
              </a>
            </div>
          </Reveal>
        </div>

        {/* Bottom meta band */}
        <div className="absolute bottom-8 left-0 right-0 px-6">
          <Reveal
            delay={250}
            className="mx-auto max-w-6xl flex items-center justify-between text-[10px] tracking-[0.28em] uppercase text-taupe/80"
          >
            <span>389 Borden Ave</span>
            <span className="hidden md:inline">★★★★★ on Google</span>
            <span>+1 (416) 700-3096</span>
          </Reveal>
        </div>
      </section>

      {/* Work proof — small image strip below hero */}
      <section aria-label="Recent work" className="pb-16 md:pb-24">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal
            as="div"
            stagger
            className="grid grid-cols-3 gap-3 md:gap-4"
          >
            {workPhotos.map((p) => (
              <figure
                key={p.src}
                className="relative overflow-hidden rounded-xl aspect-[4/5]"
              >
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 768px) 240px, 33vw"
                  className="object-cover"
                />
              </figure>
            ))}
          </Reveal>
          <Reveal
            delay={200}
            className="mt-6 flex items-center justify-between text-[10px] tracking-[0.28em] uppercase text-taupe/80"
          >
            <span>Recent work</span>
            <a
              href="https://www.instagram.com/parisa_hairstyler/"
              target="_blank"
              rel="noreferrer"
              className="nav-link"
            >
              More on Instagram →
            </a>
          </Reveal>
        </div>
      </section>

      {/* About */}
      <section id="about" className="border-t border-ink/10">
        <div className="mx-auto max-w-4xl px-6 py-24 md:py-32 text-center">
          <Reveal>
            <p className="text-xs tracking-[0.28em] uppercase text-taupe mb-6">
              About
            </p>
            <h2 className="text-3xl md:text-4xl font-light leading-tight tracking-tight">
              Care, patience, and a stylist who actually listens.
            </h2>
            <p className="mt-8 text-lg text-ink/70 leading-relaxed max-w-2xl mx-auto">
              Parisa Mousavi has built her salon around a simple idea: every
              client leaves feeling heard and looking like themselves — only
              better. From a four-year-old&apos;s first haircut to a wedding-day
              blowout, the work is precise, the atmosphere is warm, and the
              advice is honest. For skincare, Maryam brings the same care to
              every facial and treatment.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="border-t border-ink/10 bg-white/40">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <Reveal className="max-w-2xl mb-16">
            <p className="text-xs tracking-[0.28em] uppercase text-taupe mb-6">
              Services
            </p>
            <h2 className="text-3xl md:text-4xl font-light leading-tight tracking-tight">
              Everything we offer.
            </h2>
            <p className="mt-5 text-ink/65 leading-relaxed">
              Hair and skincare, all under one roof. Prices vary by length and
              service — text or call for a quick quote.
            </p>
          </Reveal>
          <Reveal as="ul" stagger className="grid md:grid-cols-2 gap-x-12 gap-y-10">
            {services.map((s) => (
              <li key={s.name} className="card-lift border-t border-ink/10 pt-6">
                <h3 className="text-xl font-medium mb-2">{s.name}</h3>
                <p className="text-ink/65 leading-relaxed">{s.desc}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="border-t border-ink/10">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32">
          <Reveal className="max-w-2xl mb-16">
            <p className="text-xs tracking-[0.28em] uppercase text-taupe mb-6">
              Reviews
            </p>
            <h2 className="text-3xl md:text-4xl font-light leading-tight tracking-tight">
              What clients are saying.
            </h2>
            <p className="mt-5 text-ink/65 leading-relaxed">
              Hundreds of five-star reviews on Google. A few favorites.
            </p>
          </Reveal>
          <Reveal as="div" stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((r) => (
              <figure
                key={r.name}
                className="card-lift bg-cream border border-ink/10 p-7 flex flex-col"
              >
                <div
                  className="text-rose text-lg mb-4 tracking-wider"
                  aria-label="5 out of 5 stars"
                >
                  ★★★★★
                </div>
                <blockquote className="text-ink/80 leading-relaxed flex-1">
                  &ldquo;{r.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 text-sm font-medium tracking-wide">
                  — {r.name}
                </figcaption>
              </figure>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Visit / Contact */}
      <section id="visit" className="border-t border-ink/10 bg-ink text-cream">
        <div className="mx-auto max-w-6xl px-6 py-24 md:py-32 grid md:grid-cols-2 gap-12 md:gap-16">
          <Reveal>
            <p className="text-xs tracking-[0.28em] uppercase text-cream/60 mb-6">
              Visit
            </p>
            <h2 className="text-3xl md:text-4xl font-light leading-tight tracking-tight">
              Come see us.
            </h2>
            <p className="mt-6 text-cream/75 leading-relaxed max-w-md">
              Walk-ins welcome when available. For colors, treatments, and
              bridal, we recommend booking ahead.
            </p>
            <a
              href="tel:+14167003096"
              className="btn mt-10 inline-flex items-center rounded-full bg-cream text-ink px-7 py-3.5 text-sm font-medium hover:bg-cream/90"
            >
              Call to book
            </a>
          </Reveal>
          <Reveal as="dl" stagger delay={80} className="grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm">
            <div>
              <dt className="text-cream/55 tracking-[0.18em] uppercase text-xs mb-3">
                Address
              </dt>
              <dd className="leading-relaxed">
                389 Borden Ave
                <br />
                Newmarket, ON L3Y 5C1
                <br />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=389+Borden+Ave+Newmarket+ON+L3Y+5C1"
                  target="_blank"
                  rel="noreferrer"
                  className="nav-link mt-2 inline-block"
                >
                  View on Google Maps
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-cream/55 tracking-[0.18em] uppercase text-xs mb-3">
                Phone
              </dt>
              <dd className="leading-relaxed">
                <a href="tel:+14167003096" className="nav-link">
                  +1 (416) 700-3096
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-cream/55 tracking-[0.18em] uppercase text-xs mb-3">
                Hours
              </dt>
              <dd className="leading-relaxed">
                Mon – Sat
                <br />
                By appointment
              </dd>
            </div>
            <div>
              <dt className="text-cream/55 tracking-[0.18em] uppercase text-xs mb-3">
                Follow
              </dt>
              <dd className="leading-relaxed">
                <a
                  href="https://www.instagram.com/parisa_hairstyler/"
                  target="_blank"
                  rel="noreferrer"
                  className="nav-link"
                >
                  @parisa_hairstyler
                </a>
              </dd>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-cream/55 border-t border-cream/10">
        <div className="mx-auto max-w-6xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs tracking-wide">
          <p>© {new Date().getFullYear()} Parisa Mousavi Beauty Salon</p>
          <p>Newmarket, Ontario</p>
        </div>
      </footer>
    </main>
  );
}

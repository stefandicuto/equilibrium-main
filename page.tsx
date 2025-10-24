import Image from "next/image";
import ThemeProvider from "./theme/ThemeProvider";
import RevealOnView from "@/components/RevealOnView";
import Faq from "@/components/Faq";

type SearchParams = {
  brand_name?: string;
  tagline?: string;
  greeting?: string;
  main_description?: string;
  step1_title?: string;
  step2_title?: string;
  step3_title?: string;
  step4_title?: string;
  primary_color?: string;
  background_color?: string;
  font_size?: string;
  photo_url?: string;
};

export default function Page({ searchParams }: { searchParams: SearchParams }) {
  const cfg = {
    primary: searchParams.primary_color ?? "#fa5d89",
    bg: searchParams.background_color ?? "#fefaf1",
    baseFontPx: Number(searchParams.font_size ?? 16)
  };

  const brandName = searchParams.brand_name ?? "EQUILIBRIUM";
  const tagline = searchParams.tagline ?? "A social dining experience";
  const greeting = searchParams.greeting ?? "Nice to meet you.";
  const mainDescription =
    searchParams.main_description ??
    "We bring people together to spark genuine conversation and real connection over great food at the city's favourite spots.";

  const heroPhoto =
    searchParams.photo_url ??
    "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop";

  return (
    <ThemeProvider config={cfg}>
      <nav className="fixed top-0 w-full z-50 minimal-nav border-b border-gray-100/70">
        <div className="max-w-6xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <a href="#top" className="flex items-center space-x-3">
              <img
                src="https://i.postimg.cc/D4srPrFb/equilibrium-logo.png"
                alt={`${brandName} logo`}
                className="h-10 w-auto"
                onError={(e) => ((e.target as HTMLImageElement).style.display = "none")}
              />
              <span id="brand-name" className="text-2xl font-light tracking-wide">
                {brandName}
              </span>
            </a>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#cta" className="btn btn-primary">Become a Member</a>
              <button className="btn btn-primary" aria-label="Log in">Log In</button>
            </div>
          </div>
        </div>
      </nav>

      <main id="top">
        {/* HERO: text left, photo right */}
        <section className="pt-32 pb-12 px-6 lg:px-8">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="text-center md:text-left">
              <div className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium fade-in stagger-1"
                   style={{ backgroundColor: "rgba(250,93,137,0.12)", color: "var(--primary)" }}
                   aria-hidden="true">{tagline}</div>
              <h1 id="greeting" className="text-5xl md:text-6xl font-bold mt-4 mb-6 fade-in stagger-1">{greeting}</h1>
              <p id="main-description" className="text-xl md:text-2xl text-gray-700 font-light leading-relaxed max-w-2xl mx-auto md:mx-0 fade-in stagger-2">
                {mainDescription}
              </p>
              <div className="mt-10 fade-in stagger-3">
                <a href="#cta" className="btn btn-primary text-lg">Become a Member</a>
              </div>
            </div>

            <div className="relative fade-in stagger-2">
              <div className="absolute -z-10 -top-6 -right-6 w-40 h-40 rounded-full opacity-20 blur-2xl"
                   style={{ background: "var(--primary)" }} aria-hidden="true" />
              <div className="relative">
                <Image src={heroPhoto} alt="Friends sharing dinner at a cozy restaurant."
                       width={900} height={900} priority
                       className="w-full h-auto rounded-2xl object-cover shadow-xl ring-1 ring-black/5" />
                <div className="hidden md:block absolute -bottom-4 -left-4 w-24 h-24 rounded-2xl -z-10"
                     style={{ background: "var(--primary)", opacity: 0.12 }} aria-hidden="true" />
              </div>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-12 px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-light mb-4">HOW IT WORKS</h2>
              <p className="text-2xl font-bold leading-relaxed max-w-3xl mx-auto">It all begins with generosity and gratitude.</p>
            </div>

            <div className="space-y-20">
              <article className="step-card bg-white p-8 md:p-12 rounded-lg relative fade-in">
                <div className="connection-line" />
                <div className="step-number">1</div>
                <h3 id="step1-title" className="text-2xl md:text-3xl font-light mb-6">Become a member</h3>
                <div className="text-lg text-gray-700 font-light leading-relaxed space-y-4">
                  <p>Step into the EQUILIBRIUM community by sharing a few simple details about yourself.</p>
                  <p>Membership connects you to a network of people who meet over dinner for friendship, personal growth, and professional connection.</p>
                  <p>As a member, you'll be able to <strong>start</strong> or <strong>join</strong> social dining experiences — each one an opportunity to meet new people and share meaningful conversation.</p>
                </div>
              </article>

              <article className="step-card bg-white p-8 md:p-12 rounded-lg relative fade-in stagger-1">
                <div className="connection-line" />
                <div className="step-number">2</div>
                <h3 id="step2-title" className="text-2xl md:text-3xl font-light mb-6">Start a social dining experience</h3>
                <div className="text-lg text-gray-700 font-light leading-relaxed space-y-4">
                  <p>Each social dining experience starts with a simple intention: to connect.</p>
                  <p>Choose your preferences — cuisine, price range, date, and time — and decide how many members you'd like to invite.</p>
                  <p>You're in full control — any day of the week, whenever connection fits.</p>
                  <p>EQUILIBRIUM arranges the restaurant and brings together members who fit your vibe and availability.</p>
                  <p>You take care of the bill for the table — a gesture of generosity that starts the experience.</p>
                  <p>We handle the rest — just arrive and enjoy.</p>
                </div>
              </article>

              <article className="step-card bg-white p-8 md:p-12 rounded-lg relative fade-in stagger-2">
                <div className="connection-line" />
                <div className="step-number">3</div>
                <h3 id="step3-title" className="text-2xl md:text-3xl font-light mb-6">Join a social dining experience</h3>
                <div className="text-lg text-gray-700 font-light leading-relaxed space-y-4">
                  <p>When a member starts an experience that fits your interests and schedule, you'll receive an invitation to join.</p>
                  <p>Once you accept, we confirm the restaurant and share the details.</p>
                  <p>Your presence completes the experience — a gesture of gratitude that brings balance to the table.</p>
                  <p>Show up, enjoy the evening, and connect.</p>
                </div>
              </article>

              <article className="step-card bg-white p-8 md:p-12 rounded-lg relative last-step fade-in stagger-3">
                <div className="step-number">4</div>
                <h3 id="step4-title" className="text-2xl md:text-3xl font-light mb-6">Experience connection</h3>
                <div className="text-lg text-gray-700 font-light leading-relaxed space-y-4">
                  <p>EQUILIBRIUM takes care of everything behind the scenes.</p>
                  <p>What matters most is the shared moment — conversation, discovery, and real human connection.</p>
                  <p className="font-medium text-gray-900">Every table is balanced by generosity and gratitude.</p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* Balance */}
        <section className="py-20 px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="balance-animation inline-block mb-8">
              <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24" style={{ color: "var(--primary)" }}>
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                <circle cx="8" cy="12" r="2" opacity="0.7" />
                <circle cx="16" cy="12" r="2" opacity="0.7" />
                <path d="M12 8c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4-1.79-4-4-4zm0 6c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" opacity="0.5" />
              </svg>
            </div>
            <h2 className="text-3xl md:text-4xl font-light mb-8">The balance of connection</h2>
            <p className="text-xl text-gray-700 font-light leading-relaxed mb-8">
              EQUILIBRIUM brings people together beyond social and financial barriers. We believe genuine connection shouldn't depend on what you have, but on what you're willing to share.
            </p>
          </div>
        </section>

        {/* CTA */}
        <section id="cta" className="py-20 px-6 lg:px-8" style={{ backgroundColor: "var(--primary)" }}>
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-light mb-8" style={{ color: "var(--bg)" }}>Ready to connect?</h2>
            <p className="text-xl font-light mb-12" style={{ color: "var(--bg)" }}>Meet new people for friendship, personal growth, and professional connection.</p>
            <div className="flex justify-center">
              <a href="#top" className="btn btn-invert text-lg" aria-label="Become a Member">Become a Member</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 px-6 lg:px-8" style={{ backgroundColor: "var(--primary)" }}>
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-light" style={{ color: "var(--bg)" }}>© {new Date().getFullYear()} {brandName}</p>
        </div>
      </footer>
    </ThemeProvider>
  );
}

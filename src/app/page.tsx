import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const steps = [
  {
    number: "01",
    title: "Build Your Quiz",
    description:
      "Pick your questions, set up result categories, and match each outcome to one of your services. The drag-and-drop builder takes about five minutes.",
  },
  {
    number: "02",
    title: "Drop the Link Anywhere",
    description:
      "Post it on Instagram, text it to prospects, embed it on your site. One link turns every channel into a lead-capture machine.",
  },
  {
    number: "03",
    title: "Get Warm Leads, Sorted",
    description:
      "Prospects answer, leave their email, and see a personalized result. You see exactly who they are and what they need \u2014 before the first conversation.",
  },
];

const benefits = [
  {
    title: "Pre-Qualify Every Lead",
    description:
      "Know what each prospect wants before you call them back. Quiz answers reveal their budget, timeline, and pain points so you skip the guesswork.",
    icon: "\u{1F3AF}",
  },
  {
    title: "Set Up in Minutes, Not Days",
    description:
      "No developer. No design skills. Pick a template, add your questions, hit publish. Your quiz is live before your coffee gets cold.",
    icon: "\u26A1",
  },
  {
    title: "One Link, Every Platform",
    description:
      "Instagram bio, email signature, Google Business Profile, text message follow-ups. Your quiz works wherever your prospects already hang out.",
    icon: "\u{1F310}",
  },
  {
    title: "See What Your Market Actually Wants",
    description:
      "Quiz responses show you patterns in real time. Spot which services are in demand, adjust your offers, and stop guessing what to promote.",
    icon: "\u{1F4CA}",
  },
];

const testimonials = [
  {
    quote:
      "I added a \u2018Find Your Training Plan\u2019 quiz to my Instagram bio and pulled in 53 new leads in two weeks. Half of them booked a consultation. Nothing else I\u2019ve tried comes close.",
    name: "Danielle R.",
    role: "Fitness coach, Fort Lauderdale",
  },
  {
    quote:
      "Buyers take my \u2018What\u2019s Your Ideal Neighborhood?\u2019 quiz and I get their email plus exactly what they\u2019re looking for. I show up to the first call already knowing their must-haves.",
    name: "Carlos M.",
    role: "Real estate agent, Miami",
  },
  {
    quote:
      "My intake used to be a long form nobody finished. Now it\u2019s a two-minute quiz that feels like a conversation. Completion rate tripled, and the leads are way more qualified.",
    name: "Jasmine W.",
    role: "Wellness consultant, Boca Raton",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0F2B46]">
        <div className="absolute inset-0 opacity-[0.07]" style={{backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)", backgroundSize: "40px 40px"}} />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#14B8A6]/10 border border-[#14B8A6]/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" />
              <span className="text-[#14B8A6] text-sm font-medium">
                Now in early access
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-[1.1] tracking-tight">
              Turn Curiosity
              <br />
              <span className="text-[#14B8A6]">Into Clients</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-slate-300 leading-relaxed max-w-xl">
              Build a quick, branded quiz that qualifies your leads and routes
              them to the right service. Prospects get answers they care about.
              You get their email and exactly what they need.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                href="/builder"
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold text-[#0F2B46] bg-[#14B8A6] rounded-xl hover:bg-[#0d9488] transition-all shadow-lg shadow-[#14B8A6]/20"
              >
                Build Your First Quiz — Free
                <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold text-white border border-slate-500/30 rounded-xl hover:bg-white/5 transition-all"
              >
                See How It Works
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 sm:py-28 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-[#14B8A6] uppercase tracking-widest mb-3">
              Live in under 5 minutes
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F2B46] tracking-tight">
              How It Works
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {steps.map((step) => (
              <div key={step.number} className="bg-white rounded-2xl p-8 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow h-full">
                <span className="text-4xl font-extrabold text-[#14B8A6]/20 block mb-4">
                  {step.number}
                </span>
                <h3 className="text-xl font-bold text-[#0F2B46] mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold text-[#F97316] uppercase tracking-widest mb-3">
              Why Hawselink
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F2B46] tracking-tight">
              Built for the one-person business
            </h2>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
              You wear every hat. You need leads that are already warm when they
              hit your inbox — not another tool that creates more work.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {benefits.map((benefit) => (
              <div
                key={benefit.title}
                className="group bg-white rounded-2xl p-8 border border-slate-200/80 hover:border-[#14B8A6]/30 shadow-sm hover:shadow-md transition-all"
              >
                <span className="text-3xl mb-4 block">{benefit.icon}</span>
                <h3 className="text-lg font-bold text-[#0F2B46] mb-2 group-hover:text-[#14B8A6] transition-colors">
                  {benefit.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 sm:py-28 bg-[#F8FAFC]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F2B46] tracking-tight">
              Real results from real operators
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-8 border border-slate-200/80 shadow-sm">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-[#F97316]" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-slate-700 leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div>
                  <p className="font-semibold text-[#0F2B46]">{t.name}</p>
                  <p className="text-sm text-slate-500">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 sm:py-28 bg-[#0F2B46]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Your next client is already curious
          </h2>
          <p className="mt-4 text-lg text-slate-300 leading-relaxed">
            Give them a reason to raise their hand. Build a quiz in five
            minutes, share the link, and start waking up to qualified leads.
            Free to start — no credit card required.
          </p>
          <Link
            href="/builder"
            className="mt-8 inline-flex items-center px-8 py-4 text-lg font-semibold text-[#0F2B46] bg-[#14B8A6] rounded-xl hover:bg-[#0d9488] transition-all shadow-lg shadow-[#14B8A6]/20"
          >
            Build Your First Quiz — Free
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

import ContactForm from "./ContactForm";

export default function Home() {
  return (
    <div className="min-h-screen font-sans">
      <Nav />
      <Hero />
      <About />
      <Services />
      <HowItWorks />
      <Testimonials />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  );
}

/* ─── Navigation ─────────────────────────────────────────────────────────── */

function Nav() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-orange-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-bold text-[#c84b11]">
          Spanish with Georgina
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-stone-600">
          <a href="#about" className="hover:text-[#c84b11] transition-colors">
            About
          </a>
          <a
            href="#services"
            className="hover:text-[#c84b11] transition-colors"
          >
            Lessons
          </a>
          <a href="#pricing" className="hover:text-[#c84b11] transition-colors">
            Pricing
          </a>
          <a
            href="#contact"
            className="bg-[#c84b11] text-white px-4 py-2 rounded-full hover:bg-[#9e3a0c] transition-colors"
          >
            Book a Free Trial
          </a>
        </nav>
      </div>
    </header>
  );
}

/* ─── Hero ───────────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section className="relative pt-32 pb-24 px-6 overflow-hidden bg-[#fffbf7]">
      {/* decorative background blobs */}
      <div className="absolute -top-16 -right-24 w-96 h-96 rounded-full bg-orange-100 opacity-60 blur-3xl" />
      <div className="absolute bottom-0 -left-24 w-80 h-80 rounded-full bg-amber-100 opacity-50 blur-3xl" />

      <div className="relative max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block text-sm font-semibold text-[#c84b11] bg-orange-50 border border-orange-200 px-3 py-1 rounded-full mb-4">
            Native Speaker · Many Years of Experience
          </span>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight text-stone-900 mb-6">
            Speak Spanish{" "}
            <span className="text-[#c84b11]">with Confidence</span>
          </h1>
          <p className="text-lg text-stone-600 leading-relaxed mb-8 max-w-md">
            Personalized one-on-one lessons tailored to your goals — whether
            you&apos;re a complete beginner or looking to reach fluency. Flexible
            scheduling, real-world focus.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="bg-[#c84b11] text-white px-7 py-3.5 rounded-full font-semibold hover:bg-[#9e3a0c] transition-colors text-base"
            >
              Book a Free Trial Lesson
            </a>
            <a
              href="#about"
              className="border border-stone-300 text-stone-700 px-7 py-3.5 rounded-full font-semibold hover:border-[#c84b11] hover:text-[#c84b11] transition-colors text-base"
            >
              Learn More
            </a>
          </div>
          <div className="mt-10 flex gap-8">
            {[
              ["200+", "Students taught"],
              ["98%", "Satisfaction rate"],
              ["Years", "of experience"],
            ].map(([num, label]) => (
              <div key={label}>
                <div className="text-2xl font-bold text-stone-900">{num}</div>
                <div className="text-sm text-stone-500">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Illustrated teacher avatar */}
        <div className="flex justify-center">
          <div className="relative w-80 h-80 md:w-96 md:h-96">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-orange-200 to-amber-300 rotate-3" />
            <div className="absolute inset-0 rounded-3xl bg-[#f0ebe3] -rotate-1 overflow-hidden border-4 border-white shadow-xl">
              <svg
                viewBox="0 0 200 200"
                className="w-full h-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect width="200" height="200" fill="#f0ebe3" />
                <ellipse cx="100" cy="175" rx="55" ry="40" fill="#c84b11" />
                <rect x="88" y="118" width="24" height="28" fill="#e8c49a" />
                <ellipse cx="100" cy="105" rx="38" ry="42" fill="#e8c49a" />
                <ellipse cx="100" cy="72" rx="38" ry="20" fill="#5c3317" />
                <rect x="62" y="72" width="10" height="32" rx="5" fill="#5c3317" />
                <rect x="128" y="72" width="10" height="32" rx="5" fill="#5c3317" />
                <ellipse cx="86" cy="106" rx="5" ry="5.5" fill="#2d1a0e" />
                <ellipse cx="114" cy="106" rx="5" ry="5.5" fill="#2d1a0e" />
                <path
                  d="M88 122 Q100 133 112 122"
                  stroke="#8b4513"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Language flags row */}
      <div className="relative max-w-6xl mx-auto mt-16 flex flex-wrap gap-3 justify-center md:justify-start">
        {[
          "🇪🇸 Spain",
          "🇲🇽 Mexico",
          "🇦🇷 Argentina",
          "🇨🇴 Colombia",
          "🇵🇪 Peru",
        ].map((flag) => (
          <span
            key={flag}
            className="text-sm bg-white border border-stone-200 rounded-full px-3 py-1 text-stone-600 shadow-sm"
          >
            {flag}
          </span>
        ))}
        <span className="text-sm text-stone-400 self-center ml-1">
          &amp; all Spanish-speaking countries
        </span>
      </div>
    </section>
  );
}

/* ─── About ──────────────────────────────────────────────────────────────── */

function About() {
  return (
    <section id="about" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-sm font-semibold text-[#c84b11] uppercase tracking-widest">
            About Me
          </span>
          <h2 className="text-4xl font-bold text-stone-900 mt-2 mb-6">
            Hola, I&apos;m Georgina
          </h2>
          <p className="text-stone-600 leading-relaxed mb-4">
            I&apos;m a native Spanish speaker from Madrid, Spain, with a degree in
            Hispanic Linguistics and many years of experience teaching Spanish
            to students around the world — from total beginners to advanced
            speakers.
          </p>
          <p className="text-stone-600 leading-relaxed mb-4">
            My lessons focus on{" "}
            <strong className="text-stone-800">real conversation</strong>,
            practical vocabulary, and building the kind of intuition that lets
            you think in Spanish — not just translate in your head.
          </p>
          <p className="text-stone-600 leading-relaxed mb-8">
            I adapt to your learning style, your pace, and your goals. Whether
            you&apos;re preparing for travel, a job, an exam, or just a lifelong
            dream — I&apos;m here for it.
          </p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: "🎓", label: "BA in Hispanic Linguistics" },
              { icon: "🌍", label: "Students in 30+ countries" },
              { icon: "📚", label: "DELE exam certified tutor" },
              { icon: "⭐", label: "4.9/5 average rating" },
            ].map(({ icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 bg-[#fffbf7] rounded-xl p-3 border border-orange-100"
              >
                <span className="text-xl">{icon}</span>
                <span className="text-sm text-stone-700 font-medium">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            {
              q: "Why do you love teaching?",
              a: "Watching someone understand their first joke in Spanish is pure magic.",
            },
            {
              q: "What level do you teach?",
              a: "All levels — A1 complete beginner through C2 mastery.",
            },
            {
              q: "Which Spanish dialect?",
              a: "I teach neutral Spanish but expose you to regional accents.",
            },
            {
              q: "Lesson format?",
              a: "Live video lessons via Zoom or Google Meet, 50 minutes each.",
            },
          ].map(({ q, a }) => (
            <div
              key={q}
              className="bg-[#fffbf7] rounded-2xl p-5 border border-orange-100"
            >
              <p className="text-xs font-semibold text-[#c84b11] mb-2 uppercase tracking-wide">
                {q}
              </p>
              <p className="text-sm text-stone-700 leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Services ───────────────────────────────────────────────────────────── */

const services = [
  {
    icon: "💬",
    title: "Conversational Spanish",
    desc: "Build real fluency through structured conversation practice. Speak freely and lose your fear of making mistakes.",
    tags: ["All levels", "Speaking", "Listening"],
  },
  {
    icon: "📖",
    title: "Grammar & Writing",
    desc: "Master the structures of Spanish from the ground up — or fill in the gaps that are holding you back.",
    tags: ["Beginner–Advanced", "Writing", "Grammar"],
  },
  {
    icon: "💼",
    title: "Business Spanish",
    desc: "Professional vocabulary, email writing, meetings, presentations — Spanish for the workplace.",
    tags: ["Intermediate+", "Professional", "Writing"],
  },
  {
    icon: "🎓",
    title: "DELE / SIELE Exam Prep",
    desc: "Targeted preparation for the official Spanish proficiency exams with practice tests and expert feedback.",
    tags: ["All levels", "Certification", "Exam"],
  },
  {
    icon: "✈️",
    title: "Travel Spanish",
    desc: "The phrases, cultural tips, and confidence you need to navigate any Spanish-speaking country.",
    tags: ["Beginner", "Speaking", "Culture"],
  },
  {
    icon: "👧",
    title: "Kids & Teens",
    desc: "Fun, engaging lessons designed for younger learners using games, songs, and visual learning.",
    tags: ["Ages 6–17", "Interactive", "Fun"],
  },
];

function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-[#fffbf7]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-[#c84b11] uppercase tracking-widest">
            What I Offer
          </span>
          <h2 className="text-4xl font-bold text-stone-900 mt-2">
            Lessons for Every Goal
          </h2>
          <p className="text-stone-500 mt-3 max-w-xl mx-auto">
            No two students are the same. Every lesson is customized to your
            level, your interests, and what you actually want to do with
            Spanish.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {services.map(({ icon, title, desc, tags }) => (
            <div
              key={title}
              className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm hover:shadow-md hover:border-orange-200 transition-all"
            >
              <div className="text-3xl mb-4">{icon}</div>
              <h3 className="text-lg font-bold text-stone-900 mb-2">{title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed mb-4">
                {desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs bg-orange-50 text-[#c84b11] border border-orange-100 rounded-full px-2.5 py-0.5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── How It Works ───────────────────────────────────────────────────────── */

const steps = [
  {
    n: "01",
    title: "Book a Free Trial",
    desc: "Fill out the form below and pick a time that works for you. The first lesson is free — no commitment.",
  },
  {
    n: "02",
    title: "We Assess Your Level",
    desc: "In our first session we chat, identify your goals, and place you at the right starting point.",
  },
  {
    n: "03",
    title: "Your Custom Plan",
    desc: "I design a learning plan built around your schedule, learning style, and objectives.",
  },
  {
    n: "04",
    title: "Start Speaking!",
    desc: "Weekly lessons, homework, and progress check-ins keep you on track and motivated.",
  },
];

function HowItWorks() {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-[#c84b11] uppercase tracking-widest">
            The Process
          </span>
          <h2 className="text-4xl font-bold text-stone-900 mt-2">
            How It Works
          </h2>
        </div>
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map(({ n, title, desc }) => (
            <div key={n} className="text-center">
              <div className="w-14 h-14 rounded-full bg-orange-50 border-2 border-[#c84b11] flex items-center justify-center mx-auto mb-4">
                <span className="text-[#c84b11] font-bold text-lg">{n}</span>
              </div>
              <h3 className="font-bold text-stone-900 mb-2">{title}</h3>
              <p className="text-stone-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ───────────────────────────────────────────────────────── */

const testimonials = [
  {
    name: "Marcus T.",
    country: "🇺🇸 USA",
    level: "Beginner → B1",
    quote:
      "After 6 months with Georgina I had my first full conversation with my Colombian girlfriend's family. I literally cried. She's an incredible teacher.",
  },
  {
    name: "Yuki N.",
    country: "🇯🇵 Japan",
    level: "B2 → C1",
    quote:
      "I needed DELE C1 in 3 months for a job in Spain. Georgina tailored every lesson to the exam format. I passed with distinction.",
  },
  {
    name: "Amelia R.",
    country: "🇬🇧 UK",
    level: "Intermediate",
    quote:
      "The best investment I've made for my career. I now run meetings in Spanish with our Latin America team. Couldn't have done it without Georgina.",
  },
  {
    name: "Carlos M.",
    country: "🇧🇷 Brazil",
    level: "Heritage speaker",
    quote:
      "Portuguese is my first language so I thought learning Spanish would be easy — but the false friends were killing me. Georgina fixed all my bad habits.",
  },
  {
    name: "Sarah K.",
    country: "🇦🇺 Australia",
    level: "Beginner → A2",
    quote:
      "I tried apps for two years and barely made progress. Three months with Georgina and I can hold real conversations. The difference is unreal.",
  },
  {
    name: "Ahmed F.",
    country: "🇦🇪 UAE",
    level: "Business Spanish",
    quote:
      "Professional, patient, and incredibly knowledgeable. My confidence in Spanish business settings has completely transformed.",
  },
];

function Testimonials() {
  return (
    <section className="py-24 px-6 bg-[#fffbf7]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-[#c84b11] uppercase tracking-widest">
            Student Stories
          </span>
          <h2 className="text-4xl font-bold text-stone-900 mt-2">
            What My Students Say
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map(({ name, country, level, quote }) => (
            <div
              key={name}
              className="bg-white rounded-2xl p-6 border border-stone-100 shadow-sm"
            >
              <div className="text-[#f5a623] text-xl mb-3">★★★★★</div>
              <p className="text-stone-700 text-sm leading-relaxed mb-5 italic">
                &ldquo;{quote}&rdquo;
              </p>
              <div className="flex items-center gap-3 pt-4 border-t border-stone-100">
                <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-[#c84b11] font-bold text-sm">
                  {name[0]}
                </div>
                <div>
                  <div className="font-semibold text-stone-900 text-sm">
                    {name}
                  </div>
                  <div className="text-xs text-stone-400">
                    {country} · {level}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Pricing ────────────────────────────────────────────────────────────── */

const plans = [
  {
    name: "Single Lesson",
    price: "$25",
    per: "per hour",
    desc: "Perfect for trying it out or occasional top-ups.",
    features: [
      "1 live lesson (1 hour)",
      "Lesson summary & notes",
      "Homework materials",
    ],
    cta: "Book a Lesson",
    highlight: false,
  },
  {
    name: "Monthly Plan",
    price: "$100",
    per: "4 lessons / month",
    desc: "The most popular choice — consistent progress at a great rate.",
    features: [
      "4 live lessons (1 hour each)",
      "Custom learning plan",
      "Lesson notes & recordings",
      "Homework + feedback",
      "WhatsApp support between lessons",
    ],
    cta: "Start Monthly Plan",
    highlight: true,
  },
  {
    name: "Intensive Plan",
    price: "$200",
    per: "8 lessons / month",
    desc: "Fast-track your progress with twice-weekly sessions.",
    features: [
      "8 live lessons (1 hour each)",
      "Priority scheduling",
      "Full learning plan",
      "Lesson notes & recordings",
      "Unlimited WhatsApp support",
      "Monthly progress report",
    ],
    cta: "Go Intensive",
    highlight: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <span className="text-sm font-semibold text-[#c84b11] uppercase tracking-widest">
            Pricing
          </span>
          <h2 className="text-4xl font-bold text-stone-900 mt-2">
            Simple, Transparent Pricing
          </h2>
          <p className="text-stone-500 mt-3">
            First trial lesson is always{" "}
            <strong className="text-stone-700">free</strong>.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 items-center">
          {plans.map(({ name, price, per, desc, features, cta, highlight }) => (
            <div
              key={name}
              className={`rounded-2xl p-8 border ${
                highlight
                  ? "bg-[#c84b11] border-[#c84b11] text-white shadow-xl scale-105"
                  : "bg-[#fffbf7] border-stone-200"
              }`}
            >
              {highlight && (
                <div className="text-xs font-bold bg-white/20 text-white rounded-full px-3 py-1 inline-block mb-4">
                  Most Popular
                </div>
              )}
              <div
                className={`text-sm font-semibold mb-1 ${highlight ? "text-orange-200" : "text-[#c84b11]"}`}
              >
                {name}
              </div>
              <div
                className={`text-4xl font-bold mb-1 ${highlight ? "text-white" : "text-stone-900"}`}
              >
                {price}
              </div>
              <div
                className={`text-xs mb-3 ${highlight ? "text-orange-200" : "text-stone-400"}`}
              >
                {per}
              </div>
              <p
                className={`text-sm mb-6 leading-relaxed ${highlight ? "text-orange-100" : "text-stone-500"}`}
              >
                {desc}
              </p>
              <ul className="space-y-2 mb-8">
                {features.map((f) => (
                  <li
                    key={f}
                    className={`text-sm flex items-start gap-2 ${highlight ? "text-white" : "text-stone-700"}`}
                  >
                    <span
                      className={`mt-0.5 ${highlight ? "text-orange-200" : "text-[#c84b11]"}`}
                    >
                      ✓
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`block text-center px-6 py-3 rounded-full font-semibold text-sm transition-colors ${
                  highlight
                    ? "bg-white text-[#c84b11] hover:bg-orange-50"
                    : "bg-[#c84b11] text-white hover:bg-[#9e3a0c]"
                }`}
              >
                {cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Contact ────────────────────────────────────────────────────────────── */

function Contact() {
  return (
    <section id="contact" className="py-24 px-6 bg-[#c84b11]">
      <div className="max-w-3xl mx-auto text-center">
        <span className="text-sm font-semibold text-orange-200 uppercase tracking-widest">
          Get Started
        </span>
        <h2 className="text-4xl font-bold text-white mt-2 mb-4">
          Book Your Free Trial Lesson
        </h2>
        <p className="text-orange-100 mb-10 text-lg">
          No payment required. Just pick a time, show up, and let&apos;s talk.
        </p>
        <ContactForm />
      </div>
    </section>
  );
}

/* ─── Footer ─────────────────────────────────────────────────────────────── */

function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-400 py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
        <div className="font-semibold text-white text-base">
          Spanish with Georgina
        </div>
        <div className="flex gap-6">
          <a href="#about" className="hover:text-white transition-colors">
            About
          </a>
          <a href="#services" className="hover:text-white transition-colors">
            Lessons
          </a>
          <a href="#pricing" className="hover:text-white transition-colors">
            Pricing
          </a>
          <a href="#contact" className="hover:text-white transition-colors">
            Contact
          </a>
        </div>
        <div>© 2026 Spanish with Georgina. All rights reserved.</div>
      </div>
    </footer>
  );
}

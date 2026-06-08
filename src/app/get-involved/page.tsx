import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Connect with Us",
    description:
      "Reach out through our contact form or attend one of our upcoming events. We want to hear your story and where you are in your journey.",
  },
  {
    number: "02",
    title: "Attend an Orientation",
    description:
      "New members start with an orientation session. You'll learn about the JGC mission, the leadership pipeline, and what to expect as you get involved.",
  },
  {
    number: "03",
    title: "Start the Assessment",
    description:
      "Take the 30-question assessment that helps us understand your current level, learning style, and growth areas. This places you correctly in the pipeline.",
  },
  {
    number: "04",
    title: "Enter the Pipeline",
    description:
      "You'll be placed at the appropriate level — Seeker, Disciple, Servant, Leader, or Multiplier — and begin your development journey with a coach assigned to you.",
  },
];

const ways = [
  {
    title: "As a New Member",
    description:
      "Just starting your faith journey or new to JGC? Start at the beginning. We'll meet you where you are.",
    cta: "Start Here",
    href: "/contact",
  },
  {
    title: "As a Leader",
    description:
      "Already leading in your church or organization? Join a cohort designed for leaders ready to multiply others.",
    cta: "Leader Cohort",
    href: "/contact",
  },
  {
    title: "As a Partner Church",
    description:
      "Is your church looking for a leadership development resource for your members? Let's talk about how JGC can serve your community.",
    cta: "Partner with Us",
    href: "/contact",
  },
];

export default function GetInvolvedPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-4">Get Involved</p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 max-w-2xl">
            There&apos;s a place for you here
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
            Whether you&apos;re just starting out or you&apos;ve been leading for years — JGC has a pathway designed for where you are right now.
          </p>
        </div>
      </section>

      {/* Ways to get involved */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-indigo-600 font-semibold text-sm uppercase tracking-widest mb-3">Entry Points</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">How You Can Plug In</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {ways.map(({ title, description, cta, href }) => (
              <div
                key={title}
                className="bg-slate-50 rounded-xl p-6 border border-slate-100 flex flex-col"
              >
                <div className="w-8 h-1 bg-indigo-600 rounded mb-4" />
                <h3 className="font-bold text-xl text-slate-900 mb-3">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed flex-1 mb-5">{description}</p>
                <Link
                  href={href}
                  className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors text-center"
                >
                  {cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process steps */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-indigo-600 font-semibold text-sm uppercase tracking-widest mb-3">The Process</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Your First 4 Steps</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {steps.map(({ number, title, description }) => (
              <div key={number} className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm flex gap-5">
                <span className="text-3xl font-bold text-indigo-200 flex-shrink-0">{number}</span>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg mb-2">{title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="py-16 bg-indigo-600 text-white">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-5">What We Ask of You</h2>
          <p className="text-indigo-100 leading-relaxed mb-8">
            JGC is not a passive experience. We ask every member to bring three things: their <strong className="text-white">faithfulness</strong>, their <strong className="text-white">availability</strong>, and a <strong className="text-white">teachable spirit</strong>. If you bring those, we&apos;ll bring the structure, the community, and the coaching.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-indigo-600 font-bold px-8 py-3 rounded-lg hover:bg-indigo-50 transition-colors"
          >
            Reach Out to Get Started
          </Link>
        </div>
      </section>
    </>
  );
}

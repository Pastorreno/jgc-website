import Link from "next/link";

const levels = [
  {
    number: 1,
    name: "Seeker",
    subtitle: "Entry — Discovering",
    description:
      "Brand new to JGC. Exploring faith, community, and what it means to follow Jesus with your whole life.",
    focus: ["The Word", "Fellowship", "Consistent attendance"],
    color: "bg-slate-100 text-slate-700",
    accent: "border-slate-300",
  },
  {
    number: 2,
    name: "Disciple",
    subtitle: "Foundation — Committed",
    description:
      "Committed to the journey. Building a daily rhythm of the Word, fellowship, worship, and prayer based on Acts 2:42.",
    focus: ["Daily devotionals", "Small group connection", "Acts 2:42 lifestyle"],
    color: "bg-blue-50 text-blue-700",
    accent: "border-blue-300",
  },
  {
    number: 3,
    name: "Servant",
    subtitle: "Active — Serving",
    description:
      "Passed the F.A.T. filter (Faithful, Available, Teachable). Actively serving in a ministry area with consistency.",
    focus: ["F.A.T. standard", "Ministry placement", "Stewardship of time & talent"],
    color: "bg-green-50 text-green-700",
    accent: "border-green-300",
  },
  {
    number: 4,
    name: "Leader",
    subtitle: "Proven — Leading",
    description:
      "Demonstrated character and consistency over time. Now leading others and taking responsibility for their growth.",
    focus: ["Leading a team or group", "Mentoring others", "Character under pressure"],
    color: "bg-amber-50 text-amber-700",
    accent: "border-amber-300",
  },
  {
    number: 5,
    name: "Multiplier",
    subtitle: "Mature — Multiplying",
    description:
      "The highest level. Raising up new leaders, reproducing culture, and expanding the Kingdom through others.",
    focus: ["Leadership development", "Network building", "Kingdom multiplication"],
    color: "bg-indigo-50 text-indigo-700",
    accent: "border-indigo-300",
  },
];

const tracks = [
  {
    title: "Assessment Pathway",
    description:
      "A 30-question framework evaluating your growth across The Word, Fellowship, Worship & Prayer, F.A.T., Stewardship, and Trait profiling.",
    icon: "📋",
  },
  {
    title: "Weekly Coaching Rhythm",
    description:
      "AI-assisted weekly assignments targeting your weakest growth areas — personalized to where you actually are, not where you think you are.",
    icon: "📆",
  },
  {
    title: "Trait-Based Development",
    description:
      "Understanding your God-given leadership style (Lion, Otter, Retriever, or Beaver) and deploying it effectively in teams.",
    icon: "🦁",
  },
  {
    title: "Omega Course Curriculum",
    description:
      "5 course manuals mapped directly to Acts 2:42-47, covering the full breadth of kingdom lifestyle and leadership principles.",
    icon: "📚",
  },
];

export default function ProgramsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-4">Programs</p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 max-w-2xl">
            A clear path for every stage of leadership
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
            JGC&apos;s programs are built around one thing: developing leaders who are formed in character, grounded in Scripture, and deployed for Kingdom impact.
          </p>
        </div>
      </section>

      {/* Pipeline */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-indigo-600 font-semibold text-sm uppercase tracking-widest mb-3">Core Program</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">The Leadership Pipeline</h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto leading-relaxed">
              Five levels. One journey. Every step is grounded in Acts 2:42-47 and evaluated by character, competency, and consistency.
            </p>
          </div>
          <div className="space-y-6">
            {levels.map(({ number, name, subtitle, description, focus, color, accent }) => (
              <div
                key={name}
                className={`rounded-xl border-l-4 ${accent} bg-white shadow-sm p-6 flex flex-col md:flex-row gap-6`}
              >
                <div className="flex-shrink-0 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-indigo-600 text-white font-bold text-lg flex items-center justify-center">
                    {number}
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-slate-900">{name}</h3>
                    <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full mt-1 ${color}`}>
                      {subtitle}
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-slate-600 leading-relaxed mb-3">{description}</p>
                  <div className="flex flex-wrap gap-2">
                    {focus.map((f) => (
                      <span key={f} className="bg-slate-100 text-slate-600 text-xs px-3 py-1 rounded-full">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F.A.T. section */}
      <section className="py-16 bg-indigo-600 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">The F.A.T. Standard</h2>
          <p className="text-indigo-100 max-w-xl mx-auto mb-10 leading-relaxed">
            Before advancing past Servant level, every member is evaluated against the F.A.T. filter. This is our non-negotiable gate.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { letter: "F", word: "Faithful", desc: "Can you be trusted to follow through — even when no one is watching?" },
              { letter: "A", word: "Available", desc: "Are you present and engaged? Ministry requires showing up." },
              { letter: "T", word: "Teachable", desc: "Do you receive correction and keep a humble posture toward growth?" },
            ].map(({ letter, word, desc }) => (
              <div key={letter} className="text-center">
                <div className="w-16 h-16 rounded-full bg-white text-indigo-600 font-bold text-3xl flex items-center justify-center mx-auto mb-4">
                  {letter}
                </div>
                <h3 className="font-bold text-xl mb-2">{word}</h3>
                <p className="text-indigo-100 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tracks */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-indigo-600 font-semibold text-sm uppercase tracking-widest mb-3">Tools & Tracks</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">How Development Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {tracks.map(({ title, description, icon }) => (
              <div key={title} className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
                <div className="text-3xl mb-4">{icon}</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-900 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Start Your Journey</h2>
          <p className="text-slate-300 mb-8">
            Every leader starts somewhere. Take the first step and join the pipeline today.
          </p>
          <Link
            href="/get-involved"
            className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-8 py-3 rounded-lg transition-colors"
          >
            Get Started
          </Link>
        </div>
      </section>
    </>
  );
}

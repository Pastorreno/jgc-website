import Link from "next/link";

const values = [
  {
    title: "Character First",
    description:
      "We believe who you are matters more than what you can do. Development starts from the inside out.",
  },
  {
    title: "Kingdom Focused",
    description:
      "We serve the advancement of God's kingdom — not a denomination, a brand, or a program.",
  },
  {
    title: "Faithful, Available, Teachable",
    description:
      "The F.A.T. standard is our filter. We invest deeply in people who are committed to growth.",
  },
  {
    title: "Multiplying Leaders",
    description:
      "The goal is never to create dependency. Every leader we raise should go on to raise others.",
  },
];

const levels = [
  { name: "Seeker", range: "Entry", description: "Just arrived. Exploring faith and community." },
  { name: "Disciple", range: "Foundation", description: "Committed to the basics. Building roots." },
  { name: "Servant", range: "Active", description: "F.A.T. tested. Faithfully serving." },
  { name: "Leader", range: "Proven", description: "Character-formed and leading others." },
  { name: "Multiplier", range: "Mature", description: "Raising up new leaders. Kingdom-focused." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-4">Our Story</p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 max-w-2xl">
            From local church to Kingdom movement
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
            JGC started as a congregation. Over time, God expanded our mandate beyond four walls — to serve leaders across churches, cities, and networks.
          </p>
        </div>
      </section>

      {/* Story section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-5">Where We Came From</h2>
              <div className="space-y-4 text-slate-600 leading-relaxed">
                <p>
                  Jesus Generation Community began as a local church with a heart for the next generation. Week after week, we poured into young people — teaching, discipling, and watching God move.
                </p>
                <p>
                  But we sensed something bigger. The leaders God was developing through us were needed beyond our walls. Families, other churches, workplaces, and communities needed the same kind of grounded, kingdom-minded people.
                </p>
                <p>
                  So we made a shift. We transitioned from a local congregation to a parachurch ministry — one that could serve leaders wherever they are, regardless of their home church or background.
                </p>
                <p>
                  Today, JGC exists to develop and deploy Kingdom leaders at scale.
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-5">Our Vision</h2>
              <div className="bg-indigo-600 text-white rounded-2xl p-8 mb-6">
                <p className="text-lg font-semibold leading-relaxed">
                  A generation of leaders who are faithful to God, available to serve, and teachable enough to keep growing — deployed across every sphere of society.
                </p>
              </div>
              <p className="text-slate-600 leading-relaxed">
                We believe the next great move of God will run through ordinary people who have been deeply formed and intentionally equipped. JGC is committed to being part of that formation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-indigo-600 font-semibold text-sm uppercase tracking-widest mb-3">What We Believe</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map(({ title, description }) => (
              <div key={title} className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm">
                <div className="w-8 h-1 bg-indigo-600 rounded mb-4" />
                <h3 className="font-bold text-slate-900 text-lg mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pipeline overview */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-indigo-600 font-semibold text-sm uppercase tracking-widest mb-3">How We Develop</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">The 5-Level Leadership Pipeline</h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">
              Every person in JGC moves through a clear, character-based journey — rooted in Acts 2:42-47.
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-4">
            {levels.map(({ name, range, description }, i) => (
              <div
                key={name}
                className="flex-1 bg-slate-50 rounded-xl p-5 border border-slate-100 text-center"
              >
                <div className="w-8 h-8 rounded-full bg-indigo-600 text-white text-sm font-bold flex items-center justify-center mx-auto mb-3">
                  {i + 1}
                </div>
                <h3 className="font-bold text-slate-900 mb-1">{name}</h3>
                <p className="text-indigo-600 text-xs font-semibold uppercase tracking-wide mb-2">{range}</p>
                <p className="text-slate-500 text-xs leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/programs"
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              Learn About the Pipeline
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-indigo-600 text-white text-center">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-4">Be Part of the Story</h2>
          <p className="text-indigo-100 mb-8">
            JGC is not a spectator ministry. We&apos;re looking for people ready to grow, serve, and lead.
          </p>
          <Link
            href="/get-involved"
            className="inline-block bg-white text-indigo-600 font-bold px-8 py-3 rounded-lg hover:bg-indigo-50 transition-colors"
          >
            Get Involved
          </Link>
        </div>
      </section>
    </>
  );
}

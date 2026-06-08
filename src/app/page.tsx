import Link from "next/link";

const programs = [
  {
    title: "Leadership Pipeline",
    description:
      "A 5-level character-based development track — from Seeker to Multiplier — built on the pattern of Acts 2:42-47.",
    icon: "🏆",
  },
  {
    title: "Discipleship Coaching",
    description:
      "One-on-one and small group coaching sessions focused on the Faithful, Available, Teachable (F.A.T.) standard.",
    icon: "🤝",
  },
  {
    title: "Kingdom Training",
    description:
      "Weekly teachings, workshops, and assignments targeting the areas where leaders need to grow most.",
    icon: "📖",
  },
];

const pillars = [
  { label: "Develop", description: "Character before competency. We build people from the inside out." },
  { label: "Deploy", description: "Leaders are positioned to serve where they are gifted and called." },
  { label: "Multiply", description: "Every leader raises another. Kingdom growth is exponential." },
];

const events = [
  {
    date: "JUN 22",
    title: "Leadership Orientation",
    description: "New member orientation for those beginning the Leadership Pipeline journey.",
    location: "TBD",
  },
  {
    date: "JUL 12",
    title: "Kingdom Culture Summit",
    description: "A one-day gathering for leaders across JGC networks to align on vision and values.",
    location: "TBD",
  },
  {
    date: "AUG 9",
    title: "Assessment Workshop",
    description: "Group assessment day for members progressing through the pipeline levels.",
    location: "TBD",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-slate-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
          <div className="max-w-3xl">
            <p className="text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-4">
              Parachurch Ministry
            </p>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
              Raising Kingdom Leaders{" "}
              <span className="text-indigo-400">Across Generations</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
              Jesus Generation Community is a parachurch ministry dedicated to developing faithful, available, and teachable leaders for the Kingdom of God — across churches, cities, and generations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/get-involved"
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3 rounded-lg transition-colors text-center"
              >
                Get Involved
              </Link>
              <Link
                href="/programs"
                className="border border-slate-600 hover:border-slate-400 text-slate-200 hover:text-white font-semibold px-8 py-3 rounded-lg transition-colors text-center"
              >
                Explore Programs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission pillars */}
      <section className="bg-indigo-600 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map(({ label, description }) => (
              <div key={label} className="text-center">
                <h3 className="text-2xl font-bold mb-2">{label}</h3>
                <p className="text-indigo-100 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About blurb */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-indigo-600 font-semibold text-sm uppercase tracking-widest mb-3">Who We Are</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-5 leading-tight">
                We exist to equip people, not fill seats
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                JGC began as a local church and has grown into a parachurch movement — crossing denominational lines to serve leaders wherever they are. We believe the next move of God runs through character-formed, kingdom-minded people.
              </p>
              <p className="text-slate-600 leading-relaxed mb-6">
                Our approach is simple: build the person, not the program. We use a structured leadership pipeline rooted in Acts 2:42-47 to develop disciples who go on to develop others.
              </p>
              <Link
                href="/about"
                className="text-indigo-600 font-semibold hover:text-indigo-700 transition-colors"
              >
                Read our story →
              </Link>
            </div>
            <div className="bg-slate-50 rounded-2xl p-8 border border-slate-100">
              <blockquote className="text-slate-700 text-lg italic leading-relaxed mb-4">
                &ldquo;And they continued steadfastly in the apostles&rsquo; doctrine and fellowship, and in breaking of bread, and in prayers.&rdquo;
              </blockquote>
              <cite className="text-slate-500 text-sm not-italic">— Acts 2:42</cite>
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-indigo-600 font-semibold text-sm uppercase tracking-widest mb-3">What We Offer</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Programs Built for Leaders</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {programs.map(({ title, description, icon }) => (
              <div
                key={title}
                className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-3xl mb-4">{icon}</div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">{title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/programs"
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
            >
              View All Programs
            </Link>
          </div>
        </div>
      </section>

      {/* Upcoming events */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-indigo-600 font-semibold text-sm uppercase tracking-widest mb-3">Calendar</p>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Upcoming Events</h2>
            </div>
            <Link href="/events" className="text-indigo-600 font-semibold hover:text-indigo-700 transition-colors">
              See all events →
            </Link>
          </div>
          <div className="space-y-4">
            {events.map(({ date, title, description, location }) => (
              <div
                key={title}
                className="flex flex-col sm:flex-row gap-4 p-6 rounded-xl border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/30 transition-colors"
              >
                <div className="flex-shrink-0 text-center bg-indigo-600 text-white rounded-lg w-20 h-16 flex flex-col items-center justify-center">
                  <span className="text-xs font-semibold uppercase tracking-wide">
                    {date.split(" ")[0]}
                  </span>
                  <span className="text-2xl font-bold leading-none">{date.split(" ")[1]}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-slate-900 text-lg">{title}</h3>
                  <p className="text-slate-500 text-sm mt-1">{description}</p>
                  <p className="text-slate-400 text-xs mt-2">{location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-900 text-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-5">Ready to take your next step?</h2>
          <p className="text-slate-300 text-lg mb-8 leading-relaxed">
            Whether you&apos;re brand new or already in leadership, JGC has a place for you. Start by getting connected.
          </p>
          <Link
            href="/get-involved"
            className="inline-block bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-10 py-4 rounded-lg text-lg transition-colors"
          >
            Get Involved Today
          </Link>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";

const upcomingEvents = [
  {
    date: { month: "JUN", day: "22" },
    title: "Leadership Orientation",
    type: "Orientation",
    description:
      "New member orientation for those beginning their journey in the JGC Leadership Pipeline. Learn what to expect, meet other members, and get placed on the right level.",
    location: "Location TBD",
    time: "10:00 AM – 12:00 PM",
  },
  {
    date: { month: "JUL", day: "12" },
    title: "Kingdom Culture Summit",
    type: "Conference",
    description:
      "A one-day gathering for leaders across JGC networks to align on vision, values, and next steps. Guest speakers, worship, and breakout sessions.",
    location: "Location TBD",
    time: "9:00 AM – 5:00 PM",
  },
  {
    date: { month: "JUL", day: "26" },
    title: "Servant Level Workshop",
    type: "Workshop",
    description:
      "A focused workshop for Disciples preparing to move into the Servant level. Covers the F.A.T. filter, ministry placement, and stewardship expectations.",
    location: "Location TBD",
    time: "2:00 PM – 5:00 PM",
  },
  {
    date: { month: "AUG", day: "9" },
    title: "Assessment Day",
    type: "Assessment",
    description:
      "Quarterly assessment day for members moving through the pipeline. Group and individual assessments covering all 30 framework questions.",
    location: "Location TBD",
    time: "9:00 AM – 1:00 PM",
  },
  {
    date: { month: "AUG", day: "23" },
    title: "Leader Cohort Launch",
    type: "Cohort",
    description:
      "Kickoff for the new Leaders cohort — an intensive 8-week program for those at the Leader and Multiplier levels.",
    location: "Location TBD",
    time: "6:00 PM – 8:30 PM",
  },
];

const typeColors: Record<string, string> = {
  Orientation: "bg-green-100 text-green-700",
  Conference: "bg-indigo-100 text-indigo-700",
  Workshop: "bg-amber-100 text-amber-700",
  Assessment: "bg-blue-100 text-blue-700",
  Cohort: "bg-purple-100 text-purple-700",
};

export default function EventsPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-4">Events</p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 max-w-2xl">
            Gatherings that build real community
          </h1>
          <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
            From orientations to summits, JGC events are designed to accelerate your growth and connect you with other Kingdom leaders.
          </p>
        </div>
      </section>

      {/* Events list */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Upcoming Events</h2>
          <div className="space-y-6">
            {upcomingEvents.map(({ date, title, type, description, location, time }) => (
              <div
                key={title}
                className="flex flex-col sm:flex-row gap-5 p-6 rounded-xl border border-slate-100 hover:border-indigo-100 hover:shadow-sm transition-all"
              >
                <div className="flex-shrink-0 text-center bg-indigo-600 text-white rounded-xl w-20 h-20 flex flex-col items-center justify-center">
                  <span className="text-xs font-semibold uppercase tracking-wide">{date.month}</span>
                  <span className="text-3xl font-bold leading-none">{date.day}</span>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <h3 className="font-bold text-slate-900 text-lg">{title}</h3>
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${typeColors[type] ?? "bg-slate-100 text-slate-600"}`}>
                      {type}
                    </span>
                  </div>
                  <p className="text-slate-500 text-sm leading-relaxed mb-3">{description}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-slate-400">
                    <span>📍 {location}</span>
                    <span>🕐 {time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stay informed */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Stay in the Loop</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Events are announced through our community channels. Get connected to make sure you never miss a gathering.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors"
          >
            Get Connected
          </Link>
        </div>
      </section>
    </>
  );
}

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-slate-900 text-white py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-indigo-400 font-semibold text-sm uppercase tracking-widest mb-4">Contact</p>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6 max-w-2xl">
            We&apos;d love to hear from you
          </h1>
          <p className="text-slate-300 text-lg max-w-xl leading-relaxed">
            Whether you have a question, want to get involved, or are interested in a church partnership — reach out and we&apos;ll get back to you.
          </p>
        </div>
      </section>

      {/* Contact form */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Send a Message</h2>
              <form className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">First Name</label>
                    <input
                      type="text"
                      placeholder="Edwin"
                      className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Last Name</label>
                    <input
                      type="text"
                      placeholder="Johnson"
                      className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">I am reaching out as…</label>
                  <select className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition bg-white">
                    <option value="">Select an option</option>
                    <option value="new-member">Someone interested in joining</option>
                    <option value="leader">An existing leader</option>
                    <option value="church">A church or organization</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Message</label>
                  <textarea
                    rows={5}
                    placeholder="Tell us a bit about yourself or what you're looking for..."
                    className="w-full border border-slate-200 rounded-lg px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
                >
                  Send Message
                </button>
                <p className="text-xs text-slate-400 text-center">
                  We typically respond within 1-2 business days.
                </p>
              </form>
            </div>

            {/* Info panel */}
            <div className="space-y-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Get in Touch</h2>
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0 text-lg">
                      🌐
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">Website</p>
                      <p className="text-slate-500 text-sm">jgcommunity.org</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-slate-50 rounded-xl p-6 border border-slate-100">
                <h3 className="font-bold text-slate-900 mb-3">Looking to partner?</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">
                  If you represent a church, ministry, or organization and want to explore how JGC can serve your community, select &ldquo;A church or organization&rdquo; in the form and tell us about your context.
                </p>
                <p className="text-sm font-semibold text-indigo-600">We&apos;d love to connect.</p>
              </div>

              <div className="bg-indigo-600 rounded-xl p-6 text-white">
                <h3 className="font-bold mb-3">Already part of JGC?</h3>
                <p className="text-indigo-100 text-sm leading-relaxed">
                  If you&apos;re an active member and need support, have a question about your pipeline level, or want to schedule time with a coach — reach out the same way and we&apos;ll route your message to the right person.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

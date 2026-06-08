import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="text-indigo-400 font-bold text-xl">JGC</span>
              <span className="text-white font-semibold text-sm">Jesus Generation Community</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              A parachurch ministry committed to raising up faithful, available, and teachable leaders for the Kingdom.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/about", label: "About JGC" },
                { href: "/programs", label: "Programs" },
                { href: "/events", label: "Events" },
                { href: "/get-involved", label: "Get Involved" },
                { href: "/contact", label: "Contact" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-slate-400 hover:text-indigo-400 transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Connect</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>jgcommunity.org</li>
              <li>
                <Link href="/contact" className="hover:text-indigo-400 transition-colors">
                  Send us a message
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-slate-500">
          <span>&copy; {new Date().getFullYear()} Jesus Generation Community. All rights reserved.</span>
          <span>Equipping Kingdom Leaders</span>
        </div>
      </div>
    </footer>
  );
}

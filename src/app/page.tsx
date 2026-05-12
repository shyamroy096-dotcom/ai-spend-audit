export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-white/10">
        <h1 className="text-2xl font-bold text-green-400">
          AI Spend Audit
        </h1>

        <button className="bg-green-500 hover:bg-green-600 transition px-5 py-2 rounded-xl font-semibold text-black">
          Run Audit
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto px-8 py-24 text-center">
        <div className="inline-block px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm mb-6">
          Reduce AI subscription waste instantly
        </div>

        <h1 className="text-6xl font-bold leading-tight mb-6">
          Cut wasted AI spend <br />
          in 3 minutes
        </h1>

        <p className="text-white/70 text-xl max-w-2xl mx-auto mb-10">
          Instant AI cost audit for Cursor, Claude, ChatGPT, Gemini,
          Copilot, and more.
        </p>

        <div className="flex items-center justify-center gap-4">
          <button className="bg-green-500 hover:bg-green-600 transition px-8 py-4 rounded-2xl font-bold text-lg text-black">
            Start Free Audit
          </button>

          <button className="border border-white/20 hover:border-white/40 transition px-8 py-4 rounded-2xl font-bold text-lg">
            View Example
          </button>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-5xl mx-auto px-8 pb-20">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h2 className="text-4xl font-bold text-green-400 mb-2">
              38%
            </h2>
            <p className="text-white/70">
              Average AI spend reduction
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h2 className="text-4xl font-bold text-green-400 mb-2">
              5 min
            </h2>
            <p className="text-white/70">
              Average audit completion time
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <h2 className="text-4xl font-bold text-green-400 mb-2">
              12+
            </h2>
            <p className="text-white/70">
              AI tools supported
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="max-w-6xl mx-auto px-8 pb-24">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-4">
            How it works
          </h2>

          <p className="text-white/60 text-lg">
            Simple workflow. Instant recommendations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <div className="text-5xl mb-5">1️⃣</div>

            <h3 className="text-2xl font-bold mb-4">
              Add your tools
            </h3>

            <p className="text-white/70">
              Enter your current AI subscriptions, plans,
              monthly spend, and team size.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <div className="text-5xl mb-5">2️⃣</div>

            <h3 className="text-2xl font-bold mb-4">
              Run audit
            </h3>

            <p className="text-white/70">
              Our audit engine evaluates pricing efficiency
              and identifies overspending.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <div className="text-5xl mb-5">3️⃣</div>

            <h3 className="text-2xl font-bold mb-4">
              Save money
            </h3>

            <p className="text-white/70">
              Get actionable recommendations and estimated
              monthly savings instantly.
            </p>
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section className="max-w-4xl mx-auto px-8 pb-24">
        <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-3xl p-10 text-center">
          <p className="text-2xl leading-relaxed text-white/90 mb-6">
            “We discovered nearly $900/month in unnecessary AI
            subscriptions across our engineering team.”
          </p>

          <div>
            <h4 className="font-bold text-lg">
              Priya Sharma
            </h4>

            <p className="text-white/60">
              Engineering Manager at a Series A startup
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-5xl mx-auto px-8 pb-24">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-6">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h3 className="text-xl font-bold mb-2">
              Is this free?
            </h3>

            <p className="text-white/70">
              Yes. You can run a complete audit for free.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h3 className="text-xl font-bold mb-2">
              Which AI tools are supported?
            </h3>

            <p className="text-white/70">
              Cursor, Claude, ChatGPT, Gemini, Copilot,
              Windsurf, and more.
            </p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h3 className="text-xl font-bold mb-2">
              Is my data stored?
            </h3>

            <p className="text-white/70">
              Audit inputs are only stored if you choose
              to save your report.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-5xl mx-auto px-8 pb-24">
        <div className="bg-green-500 rounded-3xl p-12 text-center text-black">
          <h2 className="text-5xl font-bold mb-6">
            Start your free audit
          </h2>

          <p className="text-xl mb-8 opacity-80">
            Discover hidden AI subscription waste in minutes.
          </p>

          <button className="bg-black text-white hover:bg-neutral-900 transition px-10 py-4 rounded-2xl font-bold text-lg">
            Run Free Audit
          </button>
        </div>
      </section>
    </main>
  );
}
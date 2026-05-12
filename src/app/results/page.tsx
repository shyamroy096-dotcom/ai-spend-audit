export default function ResultsPage() {
  return (
    <main className="min-h-screen bg-black text-white px-6 py-12">
      <div className="max-w-6xl mx-auto">

        {/* HEADER */}
        <div className="text-center mb-14">
          <div className="inline-block px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm mb-6">
            Audit Completed Successfully
          </div>

          <h1 className="text-6xl font-bold mb-6">
            Potential Savings
          </h1>

          <div className="text-7xl font-bold text-green-400 mb-4">
            $180/month
          </div>

          <p className="text-white/60 text-xl">
            Estimated yearly savings: $2160
          </p>
        </div>

        {/* SUMMARY CARD */}
        <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-3xl p-8 mb-10">
          <h2 className="text-3xl font-bold mb-4">
            AI-Generated Summary
          </h2>

          <p className="text-white/80 text-lg leading-relaxed">
            Your current AI stack appears overprovisioned for your
            team size and usage pattern. The largest savings come
            from replacing higher-tier collaborative subscriptions
            with individual plans that provide similar capabilities.
            Several tools also overlap in functionality, creating
            unnecessary monthly spend.
          </p>
        </div>

        {/* TOOL BREAKDOWN */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">

          {/* CARD 1 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold">
                Claude Team
              </h2>

              <div className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm">
                Save $80/mo
              </div>
            </div>

            <div className="space-y-4 text-white/80">
              <div>
                <span className="text-white font-semibold">
                  Current Spend:
                </span>{" "}
                $120/month
              </div>

              <div>
                <span className="text-white font-semibold">
                  Recommendation:
                </span>{" "}
                Switch to Claude Pro
              </div>

              <div>
                <span className="text-white font-semibold">
                  Reason:
                </span>{" "}
                Team collaboration features appear underutilized
                for a small workflow.
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold">
                Cursor Business
              </h2>

              <div className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm">
                Save $100/mo
              </div>
            </div>

            <div className="space-y-4 text-white/80">
              <div>
                <span className="text-white font-semibold">
                  Current Spend:
                </span>{" "}
                $200/month
              </div>

              <div>
                <span className="text-white font-semibold">
                  Recommendation:
                </span>{" "}
                Downgrade to Cursor Pro
              </div>

              <div>
                <span className="text-white font-semibold">
                  Reason:
                </span>{" "}
                Business-tier features are excessive for the
                reported engineering team size.
              </div>
            </div>
          </div>

        </div>

        {/* SAVINGS BREAKDOWN */}
        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 mb-12">
          <h2 className="text-3xl font-bold mb-8">
            Savings Breakdown
          </h2>

          <div className="space-y-6">

            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-white/80">
                Claude Plan Optimization
              </span>

              <span className="text-green-400 font-bold">
                +$80/mo
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-white/80">
                Cursor Tier Reduction
              </span>

              <span className="text-green-400 font-bold">
                +$100/mo
              </span>
            </div>

            <div className="flex items-center justify-between text-2xl font-bold pt-4">
              <span>Total Savings</span>

              <span className="text-green-400">
                $180/mo
              </span>
            </div>

          </div>
        </div>

        {/* CTA */}
        <div className="bg-green-500 rounded-3xl p-12 text-center text-black">
          <h2 className="text-5xl font-bold mb-6">
            Want deeper optimization?
          </h2>

          <p className="text-xl mb-8 opacity-80">
            Book a custom AI infrastructure consultation with Credex.
          </p>

          <button className="bg-black text-white hover:bg-neutral-900 transition px-10 py-4 rounded-2xl font-bold text-lg">
            Book Consultation
          </button>
        </div>

      </div>
    </main>
  );
}
export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#020617] text-white flex items-center justify-center px-6">
      <div className="text-center max-w-3xl">
        
        <h1 className="text-7xl font-bold text-emerald-400 mb-6">
          SpendWise
        </h1>

        <p className="text-2xl text-white/70 mb-12">
          Find out if you're overpaying for AI tools. Free audit in 2 minutes.
        </p>

        <a
          href="/audit"
          className="inline-block bg-emerald-400 hover:bg-emerald-500 transition text-black font-bold text-2xl px-10 py-5 rounded-2xl"
        >
          Start My Audit →
        </a>

      </div>
    </main>
  );
}
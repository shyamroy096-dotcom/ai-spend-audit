import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="text-center max-w-3xl">
        
        {/* LOGO */}
        <h1 className="text-6xl font-bold text-green-400 mb-6">
          SpendWise
        </h1>

        {/* SUBTITLE */}
        <p className="text-white/70 text-2xl mb-12">
          Find out if you're overpaying for AI tools.
          Free audit in 2 minutes.
        </p>

        {/* BUTTON */}
        <Link
          href="/audit"
          className="bg-green-400 hover:bg-green-500 text-black font-bold px-8 py-4 rounded-2xl inline-block transition"
        >
          Start My Audit →
        </Link>

      </div>
    </main>
  );
}
"use client";

import { useState } from "react";

export default function AuditPage() {
  const [tool, setTool] = useState("");
  const [plan, setPlan] = useState("");
  const [monthlySpend, setMonthlySpend] = useState("");
  const [teamSize, setTeamSize] = useState("");
  const [useCase, setUseCase] = useState("");

  return (
    <main className="min-h-screen bg-black text-white px-6 py-12">
      <div className="max-w-3xl mx-auto">

        <div className="mb-12 text-center">
          <h1 className="text-5xl font-bold mb-4">
            AI Spend Audit
          </h1>

          <p className="text-white/60 text-lg">
            Enter your AI tool stack and get instant
            cost-saving recommendations.
          </p>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-3xl p-8">

          <div className="mb-6">
            <label className="block mb-2 text-sm text-white/70">
              AI Tool
            </label>

            <select
              value={tool}
              onChange={(e) => setTool(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-4 text-white outline-none"
            >
              <option value="">Select Tool</option>
              <option>Cursor</option>
              <option>Claude</option>
              <option>ChatGPT</option>
              <option>Gemini</option>
              <option>GitHub Copilot</option>
              <option>Windsurf</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block mb-2 text-sm text-white/70">
              Current Plan
            </label>

            <select
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-4 text-white outline-none"
            >
              <option value="">Select Plan</option>
              <option>Free</option>
              <option>Pro</option>
              <option>Team</option>
              <option>Enterprise</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block mb-2 text-sm text-white/70">
              Monthly Spend ($)
            </label>

            <input
              type="number"
              placeholder="120"
              value={monthlySpend}
              onChange={(e) => setMonthlySpend(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-4 text-white outline-none"
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2 text-sm text-white/70">
              Team Size
            </label>

            <input
              type="number"
              placeholder="5"
              value={teamSize}
              onChange={(e) => setTeamSize(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-4 text-white outline-none"
            />
          </div>

          <div className="mb-8">
            <label className="block mb-2 text-sm text-white/70">
              Primary Use Case
            </label>

            <select
              value={useCase}
              onChange={(e) => setUseCase(e.target.value)}
              className="w-full bg-black border border-white/10 rounded-xl px-4 py-4 text-white outline-none"
            >
              <option value="">Select Use Case</option>
              <option>Coding</option>
              <option>Writing</option>
              <option>Research</option>
              <option>Mixed</option>
            </select>
          </div>

          <a
            href="/results"
            className="block w-full text-center bg-green-500 hover:bg-green-600 transition text-black font-bold py-4 rounded-2xl text-lg"
          >
            Generate Audit Report
          </a>

        </div>

        <div className="mt-8 text-center text-white/40 text-sm">
          No login required. Audit takes less than 2 minutes.
        </div>

      </div>
    </main>
  );
}
"use client";

import { useState } from "react";

export default function Playground() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isFallback, setIsFallback] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setStatusMessage("Generating component...");
    setResult(null);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();
      setResult(data.component);
      setIsFallback(Boolean(data.fallback));
      setStatusMessage(
        data.fallback
          ? "Fallback component loaded."
          : "Component generated successfully."
      );
    } catch {
      setIsFallback(true);
      setResult(
        `<div class="p-4 bg-red-100 text-red-700 rounded-md" role="alert">Failed to connect to the generator.</div>`
      );
      setStatusMessage("Network error occurred. Fallback rendered.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 space-y-6">
      <form onSubmit={handleGenerate} className="space-y-4">
        <label
          htmlFor="component-prompt"
          className="block text-sm font-medium text-gray-200"
        >
          Prompt / Component Requirements
        </label>
        <div className="flex gap-2">
          <input
            id="component-prompt"
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., An accessible primary call-to-action button"
            className="flex-1 px-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            aria-required="true"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            {loading ? "Generating..." : "Generate"}
          </button>
        </div>
      </form>

      <div role="status" aria-live="polite" className="sr-only">
        {statusMessage}
      </div>

      {result && (
        <section aria-labelledby="output-heading" className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 id="output-heading" className="text-lg font-semibold text-white">
              Generated Preview
            </h2>
            {isFallback && (
              <span className="text-xs px-2 py-1 bg-amber-500/20 text-amber-300 rounded border border-amber-500/40">
                Fallback State Active
              </span>
            )}
          </div>
          <div
            className="p-6 bg-slate-900 border border-slate-800 rounded-xl min-h-[120px] flex items-center justify-center"
            dangerouslySetInnerHTML={{ __html: result }}
          />
        </section>
      )}
    </div>
  );
}
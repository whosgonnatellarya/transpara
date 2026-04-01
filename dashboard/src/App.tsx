import { useState, type FormEvent } from "react";
import type { AnalysisResult } from "@transpara/shared";
import { analyzeProduct } from "./api/client";
import { demoProducts } from "./mocks/demoProducts";
import { ScoreCard } from "./components/ScoreCard";
import { SupplyPath } from "./components/SupplyPath";

export function App() {
  const [user, setUser] = useState<string | null>(null);
  const [watched, setWatched] = useState<string[]>([]);
  const [title, setTitle] = useState("Nike Shoes");
  const [brand, setBrand] = useState("Nike");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const data = await analyzeProduct({ title, brand, metadata: {} });
      setResult(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_#1e293b,_#020617_55%)] text-slate-100">
      <section className="mx-auto max-w-5xl px-6 py-14">
        <h1 className="text-4xl font-black tracking-tight sm:text-5xl">Transpara</h1>
        <p className="mt-3 max-w-2xl text-slate-300">
          Supply chain transparency for everyday products. Analyze certifications, flag greenwashing,
          and discover better alternatives.
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-sm">
          {user ? (
            <>
              <span className="text-emerald-300">Signed in as {user}</span>
              <button
                type="button"
                className="rounded-md border border-slate-700 px-3 py-1"
                onClick={() => setUser(null)}
              >
                Sign out
              </button>
            </>
          ) : (
            <button
              type="button"
              className="rounded-md bg-slate-800 px-3 py-1"
              onClick={() => setUser("demo@transpara.local")}
            >
              Mock Sign in
            </button>
          )}
        </div>

        <form onSubmit={onSubmit} className="mt-8 grid gap-3 rounded-2xl border border-cyan-900/50 bg-slate-950/70 p-5 sm:grid-cols-4">
          <input
            aria-label="Product title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2"
            placeholder="Product title"
          />
          <input
            aria-label="Brand"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2"
            placeholder="Brand"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:opacity-60"
          >
            {loading ? "Analyzing..." : "Analyze Product"}
          </button>
          <select
            aria-label="Demo products"
            onChange={(e) => {
              const item = demoProducts[Number(e.target.value)];
              setTitle(item.title);
              setBrand(item.brand);
            }}
            className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-2"
          >
            {demoProducts.map((item, idx) => (
              <option key={item.title} value={idx}>
                Demo: {item.title}
              </option>
            ))}
          </select>
        </form>

        {error && <p className="mt-4 rounded-lg bg-rose-950/60 p-3 text-rose-200">{error}</p>}

        {result && (
          <section className="mt-8 grid gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
              <ScoreCard label="Sustainability Score" score={result.sustainability_score} />
              <ScoreCard label="Ethics Score" score={result.ethics_score} />
            </div>

            <article className="rounded-xl border border-slate-700 bg-slate-950/70 p-5">
              <h2 className="text-xl font-semibold">Analysis Summary</h2>
              <p className="mt-2 text-slate-300">{result.explanation}</p>
              <p className="mt-2 text-sm text-slate-400">Origin: {result.origin_summary}</p>
              <p className="mt-2 text-sm text-cyan-300">Greenwashing Risk: {result.greenwashing_risk}</p>
            </article>

            <article className="rounded-xl border border-slate-700 bg-slate-950/70 p-5">
              <h2 className="text-xl font-semibold">Certifications</h2>
              <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-200">
                {result.certifications.length ? (
                  result.certifications.map((cert) => (
                    <li key={cert.name}>
                      {cert.name} ({cert.status}) - {cert.issuer}
                    </li>
                  ))
                ) : (
                  <li>No certifications found in current data source.</li>
                )}
              </ul>
            </article>

            <article className="rounded-xl border border-slate-700 bg-slate-950/70 p-5">
              <h2 className="text-xl font-semibold">Suggested Alternatives</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-200">
                {result.alternatives.length ? (
                  result.alternatives.map((alt) => (
                    <li key={alt.title} className="rounded-lg border border-slate-700 bg-slate-900 p-3">
                      <p className="font-medium">{alt.title} - {alt.brand}</p>
                      <p className="text-slate-300">{alt.reason}</p>
                    </li>
                  ))
                ) : (
                  <li>No alternatives available yet.</li>
                )}
              </ul>
            </article>

            <article className="rounded-xl border border-slate-700 bg-slate-950/70 p-5">
              <h2 className="text-xl font-semibold">Watched Products (Mock Account)</h2>
              <button
                type="button"
                onClick={() => setWatched((prev) => [...new Set([...prev, `${result.product.title} - ${result.product.brand}`])])}
                className="mt-3 rounded-lg bg-slate-800 px-3 py-2 text-sm"
                disabled={!user}
              >
                {user ? "Save to Watchlist" : "Sign in to save"}
              </button>
              <ul className="mt-3 list-disc pl-5 text-sm text-slate-300">
                {watched.map((item) => (
                  <li key={item}>{item}</li>
                ))}
                {!watched.length && <li>No watched products yet.</li>}
              </ul>
            </article>

            <article className="rounded-xl border border-slate-700 bg-slate-950/70 p-5">
              <h2 className="text-xl font-semibold">Supply Path</h2>
              <div className="mt-3">
                <SupplyPath nodes={result.supply_path} />
              </div>
            </article>
          </section>
        )}
      </section>
    </main>
  );
}

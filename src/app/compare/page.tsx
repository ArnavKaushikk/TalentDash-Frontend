"use client";

import { useState } from "react";

export default function ComparePage() {
  const [s1, setS1] = useState("");
  const [s2, setS2] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  async function handleCompare() {
    setLoading(true);

    try {
      const res = await fetch(
        `http://localhost:3000/api/compare?s1=${s1}&s2=${s2}`
      );

      const data = await res.json();

      setResult(data);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold mb-6">
        Compare Salaries
      </h1>

      <div className="flex flex-col gap-4 max-w-2xl">
        <input
          className="border p-2"
          placeholder="Salary ID 1"
          value={s1}
          onChange={(e) => setS1(e.target.value)}
        />

        <input
          className="border p-2"
          placeholder="Salary ID 2"
          value={s2}
          onChange={(e) => setS2(e.target.value)}
        />

        <button
          onClick={handleCompare}
          className="border p-2"
        >
          Compare
        </button>
      </div>

      {loading && (
        <p className="mt-6">Loading...</p>
      )}

      {result && (
        <div className="mt-8">
          <h2 className="text-xl font-semibold">
            Result
          </h2>

          <pre className="mt-4 border p-4 overflow-auto">
            {JSON.stringify(
              result,
              null,
              2
            )}
          </pre>
        </div>
      )}
    </main>
  );
}
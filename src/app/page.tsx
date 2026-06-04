"use client";

import { useState } from "react";
import Link from "next/link";

export default function HomePage() {
  const [company, setCompany] = useState("");

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold">
        TalentDash Frontend
      </h1>

      <p className="mt-4 text-gray-600">
        Backend API Testing Dashboard
      </p>

      <div className="mt-8 flex flex-col gap-4">
        <Link
          href="/salaries"
          className="rounded border p-4 hover:bg-gray-100"
        >
          View Salaries
        </Link>

        <select
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="rounded border p-2"

        >
          <option value="" style={{ color: "black" }}>Select Company</option>
          <option value="google" style={{ color: "black" }}>Google</option>
          <option value="amazon" style={{ color: "black" }}>Amazon</option>
          <option value="meta" style={{ color: "black" }}>Meta</option>
          <option value="microsoft" style={{ color: "black" }}>Microsoft</option>
          <option value="flipkart" style={{ color: "black" }}>Flipkart</option>
          <option value="nvidia" style={{ color: "black" }}>NVIDIA</option>
        </select>

        <Link
          href={company ? `/companies/${company}` : "/"}
          className="rounded border p-4 hover:bg-gray-100"
        >
          View Company
        </Link>

        <Link
          href="/compare"
          className="rounded border p-4 hover:bg-gray-100"
        >
          Compare Salaries
        </Link>

        <Link
  href="/ingest"
  className="rounded border p-4"
>
  Submit Salary
</Link>
      </div>
    </main>
  );
}
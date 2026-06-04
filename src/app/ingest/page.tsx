"use client";

import { useState } from "react";

export default function IngestPage() {
  const [form, setForm] = useState({
    company: "",
    role: "",
    level: "L4",
    location: "",
    currency: "INR",
    experience_years: 0,
    base_salary: 0,
    bonus: 0,
    stock: 0,
    source:"CONTRIBUTOR",
    confidence_score: 1.0
  });

  const [message, setMessage] =
    useState("");

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    try {
      const res = await fetch(
        "http://localhost:3000/api/ingest-salary",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      const data = await res.json();

      if (res.ok) {
        setMessage(
          "Salary submitted successfully!"
        );

        console.log(data);
      } else {
        setMessage(
          data.message ??
            "Submission failed"
        );
      }
    } catch (error) {
      console.error(error);
      setMessage(
        "Failed to connect to server"
      );
    }
  }

  return (
    <main className="p-8 max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Submit Salary
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <input
          placeholder="Company"
          className="border p-2 w-full"
          value={form.company}
          onChange={(e) =>
            setForm({
              ...form,
              company:
                e.target.value,
            })
          }
        />

        <input
          placeholder="Role"
          className="border p-2 w-full"
          value={form.role}
          onChange={(e) =>
            setForm({
              ...form,
              role: e.target.value,
            })
          }
        />

        <select
          className="border p-2 w-full"
          value={form.level}
          onChange={(e) =>
            setForm({
              ...form,
              level: e.target.value,
            })
          }
        >
          <option>L3</option>
          <option>L4</option>
          <option>L5</option>
          <option>L6</option>
          <option>SDE_I</option>
          <option>SDE_II</option>
          <option>SDE_III</option>
          <option>STAFF</option>
          <option>PRINCIPAL</option>
          <option>IC4</option>
          <option>IC5</option>
        </select>

        <input
          placeholder="Location"
          className="border p-2 w-full"
          value={form.location}
          onChange={(e) =>
            setForm({
              ...form,
              location:
                e.target.value,
            })
          }
        />

        <select
          className="border p-2 w-full"
          value={form.currency}
          onChange={(e) =>
            setForm({
              ...form,
              currency:
                e.target.value,
            })
          }
        >
          <option>INR</option>
          <option>USD</option>
          <option>GBP</option>
          <option>EUR</option>
        </select>

        <input
          type="number"
          placeholder="Experience Years"
          className="border p-2 w-full"
          value={
            form.experience_years
          }
          onChange={(e) =>
            setForm({
              ...form,
              experience_years:
                Number(
                  e.target.value
                ),
            })
          }
        />

        <input
          type="number"
          placeholder="Base Salary"
          className="border p-2 w-full"
          value={form.base_salary}
          onChange={(e) =>
            setForm({
              ...form,
              base_salary:
                Number(
                  e.target.value
                ),
            })
          }
        />

        <input
          type="number"
          placeholder="Bonus"
          className="border p-2 w-full"
          value={form.bonus}
          onChange={(e) =>
            setForm({
              ...form,
              bonus: Number(
                e.target.value
              ),
            })
          }
        />

        <input
          type="number"
          placeholder="Stock"
          className="border p-2 w-full"
          value={form.stock}
          onChange={(e) =>
            setForm({
              ...form,
              stock: Number(
                e.target.value
              ),
            })
          }
        />

        <button
          type="submit"
          className="border px-4 py-2 rounded"
        >
          Submit
        </button>
      </form>

      {message && (
        <p className="mt-4">
          {message}
        </p>
      )}
    </main>
  );
}
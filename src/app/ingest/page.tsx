"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

export default function IngestPage() {
  const [form, setForm] = useState({
    company: "",
    role: "",
    level: "",
    location: "",
    currency: "",
    experience_years: "",
    base_salary: "",
    bonus: "",
    stock: "",
  });

  const [message, setMessage] = useState("");

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/ingest-salary`,
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            company: form.company,
            role: form.role,
            level: form.level,
            location: form.location,
            currency: form.currency,

            experience_years: Number(
              form.experience_years
            ),

            base_salary: Number(
              form.base_salary
            ),

            bonus: Number(
              form.bonus || 0
            ),

            stock: Number(
              form.stock || 0
            ),

            source: "CONTRIBUTOR",
            confidence_score: 1.0,
          }),
        }
      );

      const data = await res.json();

      if (res.ok) {
        setMessage(
          "Salary submitted successfully!"
        );

        setForm({
          company: "",
          role: "",
          level: "",
          location: "",
          currency: "",
          experience_years: "",
          base_salary: "",
          bonus: "",
          stock: "",
        });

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
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-4xl font-bold text-[#222222]">
          Submit Salary
        </h1>

        <p className="mt-2 text-[#717171]">
          Contribute compensation
          information to TalentDash.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        <Card>
          <CardHeader>
            <CardTitle>
              Company Information
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div>
              <Label>Company</Label>

              <Input
                value={form.company}
                onChange={(e) =>
                  setForm({
                    ...form,
                    company:
                      e.target.value,
                  })
                }
              />
            </div>

            <div>
              <Label>Role</Label>

              <Input
                value={form.role}
                onChange={(e) =>
                  setForm({
                    ...form,
                    role: e.target.value,
                  })
                }
              />
            </div>

            <div>
              <Label>Level</Label>

              <Input
                value={form.level}
                onChange={(e) =>
                  setForm({
                    ...form,
                    level:
                      e.target.value,
                  })
                }
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              Location & Experience
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div>
              <Label>Location</Label>

              <Input
                value={form.location}
                onChange={(e) =>
                  setForm({
                    ...form,
                    location:
                      e.target.value,
                  })
                }
              />
            </div>

            <div>
              <Label>Currency</Label>

              <Input
                value={form.currency}
                onChange={(e) =>
                  setForm({
                    ...form,
                    currency:
                      e.target.value,
                  })
                }
              />
            </div>

            <div>
              <Label>
                Experience Years
              </Label>

              <Input
                type="number"
                value={
                  form.experience_years
                }
                onChange={(e) =>
                  setForm({
                    ...form,
                    experience_years:
                      e.target.value,
                  })
                }
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              Compensation
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div>
              <Label>
                Base Salary
              </Label>

              <Input
                type="number"
                value={
                  form.base_salary
                }
                onChange={(e) =>
                  setForm({
                    ...form,
                    base_salary:
                      e.target.value,
                  })
                }
              />
            </div>

            <div>
              <Label>Bonus</Label>

              <Input
                type="number"
                value={form.bonus}
                onChange={(e) =>
                  setForm({
                    ...form,
                    bonus:
                      e.target.value,
                  })
                }
              />
            </div>

            <div>
              <Label>Stock</Label>

              <Input
                type="number"
                value={form.stock}
                onChange={(e) =>
                  setForm({
                    ...form,
                    stock:
                      e.target.value,
                  })
                }
              />
            </div>
          </CardContent>
        </Card>

        <Button
          type="submit"
          className="w-full"
        >
          Submit Salary
        </Button>
      </form>

      {message && (
        <Card>
          <CardContent className="pt-6">
            {message}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
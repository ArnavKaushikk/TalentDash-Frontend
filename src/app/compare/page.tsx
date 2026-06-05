"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function ComparePage() {
  const [salaries, setSalaries] = useState<any[]>([]);
  const [s1, setS1] = useState("");
  const [s2, setS2] = useState("");

  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    console.log("API URL:", process.env.NEXT_PUBLIC_API_URL);
    async function loadSalaries() {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/salaries`
        );

        const data = await res.json();

        setSalaries(data.data || []);
      } catch (error) {
        console.error(error);
      }
    }

    loadSalaries();
  }, []);

  async function handleCompare() {
    if (!s1 || !s2) return;

    setLoading(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/compare?s1=${s1}&s2=${s2}`
      );

      const data = await res.json();

      setResult(data);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-[#222222]">
          Compare Salaries
        </h1>

        <p className="mt-2 text-[#717171]">
          Compare compensation packages side by side.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            Select Salary Records
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">

          <Select
            value={s1}
            onValueChange={setS1}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select first salary" />
            </SelectTrigger>

            <SelectContent>
              {salaries.map((salary) => (
                <SelectItem
                  key={salary.id}
                  value={salary.id}
                >
                  {salary.company} - {salary.role} - {salary.level} - {salary.location}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            value={s2}
            onValueChange={setS2}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select second salary" />
            </SelectTrigger>

            <SelectContent>
              {salaries.map((salary) => (
                <SelectItem
                  key={salary.id}
                  value={salary.id}
                >
                  {salary.company} - {salary.role} - {salary.level} - {salary.location}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            onClick={handleCompare}
            disabled={!s1 || !s2 || loading}
            className="w-full"
          >
            {loading
              ? "Comparing..."
              : "Compare Salaries"}
          </Button>

        </CardContent>
      </Card>

      {result && (
        <>
          <div className="grid gap-6 md:grid-cols-2">

            <Card>
              <CardHeader>
                <CardTitle>
                  {result.salary_1.company.name}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-2">
                <p>
                  <strong>Role:</strong>{" "}
                  {result.salary_1.role}
                </p>

                <p>
                  <strong>Level:</strong>{" "}
                  {result.salary_1.level}
                </p>

                <p>
                  <strong>Location:</strong>{" "}
                  {result.salary_1.location}
                </p>

                <p>
                  <strong>Experience:</strong>{" "}
                  {result.salary_1.experienceYears} years
                </p>

                <p>
                  <strong>Total Compensation:</strong>{" "}
                  {Number(
                    result.salary_1.totalCompensation
                  ).toLocaleString()}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>
                  {result.salary_2.company.name}
                </CardTitle>
              </CardHeader>

              <CardContent className="space-y-2">
                <p>
                  <strong>Role:</strong>{" "}
                  {result.salary_2.role}
                </p>

                <p>
                  <strong>Level:</strong>{" "}
                  {result.salary_2.level}
                </p>

                <p>
                  <strong>Location:</strong>{" "}
                  {result.salary_2.location}
                </p>

                <p>
                  <strong>Experience:</strong>{" "}
                  {result.salary_2.experienceYears} years
                </p>

                <p>
                  <strong>Total Compensation:</strong>{" "}
                  {Number(
                    result.salary_2.totalCompensation
                  ).toLocaleString()}
                </p>
              </CardContent>
            </Card>

          </div>

          <Card>
            <CardHeader>
              <CardTitle>
                Compensation Difference
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div className="space-y-3">

                <div className="flex justify-between">
                  <span>Base Salary</span>
                  <span>
                    {result.delta.base_delta.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Bonus</span>
                  <span>
                    {result.delta.bonus_delta.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Stock</span>
                  <span>
                    {result.delta.stock_delta.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between font-semibold">
                  <span>Total Compensation</span>
                  <span>
                    {result.delta.tc_delta.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Experience Difference</span>
                  <span>
                    {result.delta.experience_delta} years
                  </span>
                </div>

              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
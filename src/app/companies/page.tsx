"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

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

export default function CompaniesPage() {
  const router = useRouter();

  const [company, setCompany] = useState("");

  const companies = [
    "google",
    "amazon",
    "meta",
    "microsoft",
    "flipkart",
    "nvidia",
    "capgemini",
    "infosys",
    "wipro",
    "aisignal",
  ];

  return (
    <div className="flex justify-center">
      <Card className="w-full max-w-xl">
        <CardHeader>
          <CardTitle>
            Explore Companies
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-4">
          <Select
            value={company}
            onValueChange={setCompany}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select a company" />
            </SelectTrigger>

            <SelectContent>
              {companies.map((c) => (
                <SelectItem
                  key={c}
                  value={c}
                >
                  {c.charAt(0).toUpperCase() +
                    c.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            className="w-full"
            disabled={!company}
            onClick={() =>
              router.push(`/companies/${company}`)
            }
          >
            View Company
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
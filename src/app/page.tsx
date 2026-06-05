import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="space-y-12">

      <section className="py-20 text-center">
        <h1 className="text-6xl font-bold tracking-tight text-[#222222]">
          TalentDash
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-[#717171]">
          Explore compensation benchmarks,
          compare salary records,
          and contribute salary insights
          through a unified platform.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <Button asChild>
            <Link href="/salaries">
              View Salaries
            </Link>
          </Button>

          <Button
            variant="outline"
            asChild
          >
            <Link href="/companies">
              Explore Companies
            </Link>
          </Button>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">

        <Card className="p-6">
          <h2 className="mb-2 text-xl font-semibold">
            Salaries
          </h2>

          <p className="text-sm text-[#717171]">
            Browse salary records across
            companies, locations and levels.
          </p>
        </Card>

        <Card className="p-6">
          <h2 className="mb-2 text-xl font-semibold">
            Companies
          </h2>

          <p className="text-sm text-[#717171]">
            View company compensation
            distributions and salary trends.
          </p>
        </Card>

        <Card className="p-6">
          <h2 className="mb-2 text-xl font-semibold">
            Compare
          </h2>

          <p className="text-sm text-[#717171]">
            Compare compensation packages
            side by side.
          </p>
        </Card>

      </section>
    </div>
  );
}
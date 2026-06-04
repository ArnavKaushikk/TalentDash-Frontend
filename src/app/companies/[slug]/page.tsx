import { getCompany } from "@/lib/api";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function CompanyPage({
  params,
}: Props) {
  const { slug } = await params;

  const data = await getCompany(slug);

  if (data.error) {
    return (
      <main className="p-8">
        <h1>Company not found</h1>
      </main>
    );
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">
        {data.company.name}
      </h1>

      <div className="mt-4">
        <p>
          Industry: {data.company.industry}
        </p>

        <p>
          Headquarters: {data.company.headquarters}
        </p>

        <p>
          Founded: {data.company.foundedYear}
        </p>

        <p>
          Median Compensation:{" "}
          {data.median_total_compensation}
        </p>
      </div>

      <h2 className="mt-8 text-xl font-semibold">
        Level Distribution
      </h2>

      <pre className="mt-2 rounded border p-4">
        {JSON.stringify(
          data.level_distribution,
          null,
          2
        )}
      </pre>

      <h2 className="mt-8 text-xl font-semibold">
        Salaries
      </h2>

      <div className="mt-4 space-y-3">
        {data.salaries.map((salary: any) => (
          <div
            key={salary.id}
            className="rounded border p-4"
          >
            <p>
              <strong>Role:</strong>{" "}
              {salary.role}
            </p>

            <p>
              <strong>Level:</strong>{" "}
              {salary.level}
            </p>

            <p>
              <strong>Location:</strong>{" "}
              {salary.location}
            </p>

            <p>
              <strong>TC:</strong>{" "}
              {salary.totalCompensation}
            </p>
          </div>
        ))}
      </div>
    </main>
  );
}
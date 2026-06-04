import { getSalaries } from "@/lib/api";

function formatCompensation(
  amount: number,
  currency: string
) {
  switch (currency) {
    case "USD":
      return amount.toLocaleString("en-US", {
        style: "currency",
        currency: "USD",
      });

    case "INR":
      return amount.toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        maximumFractionDigits: 0,
      });

    case "GBP":
      return amount.toLocaleString("en-GB", {
        style: "currency",
        currency: "GBP",
      });

    case "EUR":
      return amount.toLocaleString("de-DE", {
        style: "currency",
        currency: "EUR",
      });

    default:
      return amount.toLocaleString();
  }
}

export default async function SalariesPage({
  searchParams,
}: {
  searchParams: Promise<{
    page?: string;
  }>;
}) {
  const params = await searchParams;

  const currentPage = Number(
    params.page ?? "1"
  );

  const data = await getSalaries(
    currentPage
  );

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-3xl font-bold mb-6">
        Salaries
      </h1>

      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead>
            <tr className="border-b bg-gray-0">
            <th className="p-2 text-left">
                ID
              </th>
              <th className="p-2 text-left">
                Company
              </th>
              <th className="p-2 text-left">
                Role
              </th>
              <th className="p-2 text-left">
                Level
              </th>
              <th className="p-2 text-left">
                Location
              </th>
              <th className="p-2 text-left">
                Experience
              </th>
              <th className="p-2 text-left">
                Currency
              </th>
              <th className="p-2 text-left">
                Total Compensation
              </th>
            </tr>
          </thead>

          <tbody>
            {data.data.map(
              (salary: any) => (
                <tr
                  key={salary.id}
                  className="border-b"
                >
                    <td className="p-2">
                    {salary.id}
                    </td>
                  <td className="p-2">
                    {salary.company}
                  </td>

                  <td className="p-2">
                    {salary.role}
                  </td>

                  <td className="p-2">
                    {salary.level}
                  </td>

                  <td className="p-2">
                    {salary.location}
                  </td>

                  <td className="p-2">
                    {
                      salary.experience_years
                    }
                  </td>

                  <td className="p-2">
                    {salary.currency}
                  </td>

                  <td className="p-2">
                    {formatCompensation(
                      Number(
                        salary.total_compensation
                      ),
                      salary.currency
                    )}
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-center gap-6 mt-8">
        {currentPage > 1 && (
          <a
            href={`/salaries?page=${
              currentPage - 1
            }`}
            className="border rounded px-4 py-2"
          >
            ← Previous
          </a>
        )}

        <span className="font-medium">
          Page {data.meta.page} of{" "}
          {data.meta.totalPages}
        </span>

        {currentPage <
          data.meta.totalPages && (
          <a
            href={`/salaries?page=${
              currentPage + 1
            }`}
            className="border rounded px-4 py-2"
          >
            Next →
          </a>
        )}
      </div>

      <div className="mt-4 text-center text-sm text-gray-500">
        Total Records:{" "}
        {data.meta.total}
      </div>
    </main>
  );
}
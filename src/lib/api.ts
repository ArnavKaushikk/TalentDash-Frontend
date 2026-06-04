const API_URL =
  process.env.NEXT_PUBLIC_API_URL!;

export async function getSalaries(
  page: number = 1
) {
  const res = await fetch(
    `${API_URL}/api/salaries?page=${page}`,
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export async function getCompany(
  slug: string
) {
  const res = await fetch(
    `${API_URL}/api/companies/${slug}`,
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export async function compareSalaries(
  s1: string,
  s2: string
) {
  const res = await fetch(
    `${API_URL}/api/compare?s1=${s1}&s2=${s2}`,
    {
      cache: "no-store",
    }
  );

  return res.json();
}
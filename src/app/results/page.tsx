"use client";

export default function ResultsPage() {

  const data =
    typeof window !== "undefined"
      ? JSON.parse(localStorage.getItem("auditResult") || "{}")
      : {};

  return (
    <main className="min-h-screen p-10 bg-white text-black">

      <h1 className="text-4xl font-bold mb-8">
        Audit Results
      </h1>

      <div className="border rounded-xl p-6 max-w-2xl shadow-lg">

        <h2 className="text-2xl font-semibold">
          Potential Savings
        </h2>

        <p className="text-5xl font-bold mt-4">
          ${data.savings}/month
        </p>

        <p className="mt-6 text-lg">
          Recommendation:
        </p>

        <p className="mt-2 text-xl">
          {data.recommendation}
        </p>

      </div>

    </main>
  );
}
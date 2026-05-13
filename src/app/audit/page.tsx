"use client";

import { useState } from "react";

export default function AuditPage() {
  const [tool, setTool] = useState("");
  const [plan, setPlan] = useState("");
  const [spend, setSpend] = useState("");
  const [seats, setSeats] = useState("");

  const calculateAudit = () => {
    let savings = 0;
    let recommendation = "";

    if (tool === "ChatGPT" && plan === "Team" && Number(seats) <= 2) {
      savings = 20;
      recommendation = "Switch to ChatGPT Plus plan";
    }

    if (tool === "Cursor" && plan === "Business" && Number(seats) <= 2) {
      savings = 20;
      recommendation = "Switch to Cursor Pro plan";
    }

    localStorage.setItem(
      "auditResult",
      JSON.stringify({
        savings,
        recommendation,
        tool,
        plan,
      })
    );

    window.location.href = "/results";
  };

  return (
    <main className="min-h-screen bg-white text-black p-10">
      <h1 className="text-4xl font-bold mb-8">
        AI Spend Audit
      </h1>

      <div className="max-w-xl space-y-6">

        <div>
          <label className="block mb-2">Tool</label>

          <select
            className="w-full border p-3 rounded-lg"
            value={tool}
            onChange={(e) => setTool(e.target.value)}
          >
            <option value="">Select Tool</option>
            <option>ChatGPT</option>
            <option>Cursor</option>
          </select>
        </div>

        <div>
          <label className="block mb-2">Plan</label>

          <select
            className="w-full border p-3 rounded-lg"
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
          >
            <option value="">Select Plan</option>
            <option>Plus</option>
            <option>Team</option>
            <option>Business</option>
          </select>
        </div>

        <div>
          <label className="block mb-2">
            Monthly Spend
          </label>

          <input
            type="number"
            className="w-full border p-3 rounded-lg"
            value={spend}
            onChange={(e) => setSpend(e.target.value)}
          />
        </div>

        <div>
          <label className="block mb-2">
            Number of Seats
          </label>

          <input
            type="number"
            className="w-full border p-3 rounded-lg"
            value={seats}
            onChange={(e) => setSeats(e.target.value)}
          />
        </div>

        <button
          onClick={calculateAudit}
          className="bg-black text-white px-6 py-3 rounded-xl"
        >
          Generate Audit
        </button>

      </div>
    </main>
  );
}
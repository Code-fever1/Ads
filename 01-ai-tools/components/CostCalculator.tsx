"use client";

import { useState } from "react";
import { monthlyCost, providerName, usd, type ApiModel } from "@/lib/api-prices";

const number = (value: string) => Math.max(Number(value.replace(/[^\d.]/g, "")) || 0, 0);

export function CostCalculator({ models }: { models: ApiModel[] }) {
  const [requests, setRequests] = useState("1000");
  const [input, setInput] = useState("2000");
  const [output, setOutput] = useState("500");
  const [provider, setProvider] = useState("all");

  const load = { requestsADay: number(requests), inputTokens: number(input), outputTokens: number(output) };
  const rows = models
    .filter((m) => provider === "all" || m.provider === provider)
    .map((m) => ({ m, cost: monthlyCost(m, load) }))
    .sort((a, b) => a.cost - b.cost);
  const money = (v: number) => {
    const digits = v < 100 ? 2 : 0;
    return `$${v.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}`;
  };

  return (
    <>
      <div className="cost-inputs">
        <label>
          Requests a day
          <input inputMode="numeric" value={requests} onChange={(e) => setRequests(e.target.value)} />
        </label>
        <label>
          Input tokens each
          <input inputMode="numeric" value={input} onChange={(e) => setInput(e.target.value)} />
        </label>
        <label>
          Output tokens each
          <input inputMode="numeric" value={output} onChange={(e) => setOutput(e.target.value)} />
        </label>
        <label>
          Provider
          <select value={provider} onChange={(e) => setProvider(e.target.value)}>
            <option value="all">All providers</option>
            {[...new Set(models.map((m) => m.provider))].map((p) => (
              <option key={p} value={p}>
                {providerName(p)}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p className="price-note" aria-live="polite">
        Cheapest for this workload: <strong>{rows[0]?.m.id}</strong> at {rows[0] ? money(rows[0].cost) : "–"} a month.
      </p>
      <div className="table-scroll">
        <table className="catalog price-table">
          <thead>
            <tr>
              <th>Model</th>
              <th>Provider</th>
              <th>Input / 1M</th>
              <th>Output / 1M</th>
              <th>A month</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ m, cost }) => (
              <tr key={`${m.provider}/${m.id}`}>
                <td data-label="Model">{m.id}</td>
                <td data-label="Provider">{providerName(m.provider)}</td>
                <td data-label="Input / 1M">{usd(m.input)}</td>
                <td data-label="Output / 1M">{usd(m.output)}</td>
                <td data-label="A month">{money(cost)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

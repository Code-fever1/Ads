"use client";

import { useState } from "react";
import { money, pct } from "@/lib/format";
import { stampDuty } from "@/lib/pay";
import { Field, n, NumberInput, ResultCard, useTrackUse } from "./shared";

export function StampDutyCalculator() {
  const [price, setPrice] = useState("350000");
  const [buyer, setBuyer] = useState<"mover" | "first" | "additional">("mover");
  const [nonResident, setNonResident] = useState(false);
  const value = Math.max(n(price), 0);
  const r = stampDuty({ price: value, firstTime: buyer === "first", additional: buyer === "additional", nonResident });
  useTrackUse("stamp-duty-calculator", value > 0);
  const g = (v: number) => money(v, "GBP", 0);

  return (
    <div className="calc">
      <div className="calc-inputs">
        <Field label="Property price" htmlFor="sd-price">
          <NumberInput id="sd-price" value={price} onChange={setPrice} prefix="£" />
        </Field>
        <Field label="You are" htmlFor="sd-buyer">
          <select id="sd-buyer" value={buyer} onChange={(e) => setBuyer(e.target.value as typeof buyer)}>
            <option value="mover">Moving home (your only property)</option>
            <option value="first">A first-time buyer</option>
            <option value="additional">Buying an additional property</option>
          </select>
        </Field>
        <label className="check">
          <input type="checkbox" checked={nonResident} onChange={(e) => setNonResident(e.target.checked)} /> Not a UK
          resident
        </label>
      </div>
      <div className="calc-results" aria-live="polite">
        <ResultCard
          primary
          label="Stamp duty to pay"
          value={g(r.total)}
          sub={value > 0 ? `${pct(r.total / value, 2)} of the price` : undefined}
        />
        {buyer === "first" && !r.relief ? (
          <p className="status">First-time buyer relief stops at £500,000, so standard rates apply.</p>
        ) : null}
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th scope="col">Part of the price</th>
                <th scope="col">Rate</th>
                <th scope="col">Tax</th>
              </tr>
            </thead>
            <tbody>
              {r.slices.map((s) => (
                <tr key={s.from}>
                  <td>
                    {g(s.from)} to {g(s.from + s.amount)}
                  </td>
                  <td>{pct(s.rate, 0)}</td>
                  <td>{g(s.tax)}</td>
                </tr>
              ))}
              {r.surcharge > 0 ? (
                <tr>
                  <td>Surcharge on the whole price</td>
                  <td>{pct(r.surcharge / value, 0)}</td>
                  <td>{g(r.surcharge)}</td>
                </tr>
              ) : null}
              <tr className="total">
                <td>Total</td>
                <td></td>
                <td>{g(r.total)}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

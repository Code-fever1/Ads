"use client";

import { useState } from "react";
import { num } from "@/lib/format";
import { n, NumberInput, useTrackUse } from "./shared";

function Row({
  id,
  before,
  between,
  after,
  calc,
  suffix = "",
}: {
  id: string;
  before: string;
  between: string;
  after?: string;
  calc: (a: number, b: number) => number;
  suffix?: string;
}) {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const result = a !== "" && b !== "" ? calc(n(a), n(b)) : null;
  useTrackUse("percentage-calculator", result !== null);

  return (
    <div className="percent-row">
      {before ? <span>{before}</span> : null}
      <NumberInput id={`${id}-a`} value={a} onChange={setA} />
      <span>{between}</span>
      <NumberInput id={`${id}-b`} value={b} onChange={setB} />
      {after ? <span>{after}</span> : null}
      <output className="percent-result" htmlFor={`${id}-a ${id}-b`}>
        {result === null || !Number.isFinite(result) ? "=" : `= ${num(result, 4)}${suffix}`}
      </output>
    </div>
  );
}

export function PercentageCalculator() {
  return (
    <div className="calc calc-stack">
      <Row id="pc-of" before="What is" between="% of" after="?" calc={(p, total) => (p / 100) * total} />
      <Row id="pc-share" before="" between="is what percent of" after="?" calc={(part, total) => (part / total) * 100} suffix="%" />
      <Row id="pc-change" before="Change from" between="to" calc={(from, to) => ((to - from) / Math.abs(from)) * 100} suffix="%" />
      <Row id="pc-add" before="Add" between="% to" calc={(p, total) => total * (1 + p / 100)} />
      <Row id="pc-off" before="Take" between="% off" calc={(p, total) => total * (1 - p / 100)} />
    </div>
  );
}

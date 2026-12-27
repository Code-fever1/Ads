"use client";

import { useMemo, useState } from "react";
import { bytes } from "@/lib/format";
import { useTrackUse } from "./shared";

const sample = `{"name":"Toolfolio","free":true,"tools":["json-formatter","image-compressor"],"version":2}`;

function sortKeys(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(sortKeys);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value as Record<string, unknown>)
        .sort()
        .map((k) => [k, sortKeys((value as Record<string, unknown>)[k])]),
    );
  }
  return value;
}

/** Turn a JSON.parse error into a line and column, where the engine gives a position. */
function locate(text: string, message: string) {
  const pos = /position (\d+)/i.exec(message);
  const lineCol = /line (\d+) column (\d+)/i.exec(message);
  if (lineCol) return { line: Number(lineCol[1]), col: Number(lineCol[2]) };
  if (!pos) return null;
  const p = Number(pos[1]);
  const before = text.slice(0, p);
  const line = before.split("\n").length;
  const col = p - before.lastIndexOf("\n");
  return { line, col };
}

export function JsonFormatter() {
  const [input, setInput] = useState(sample);
  const [indent, setIndent] = useState("2");
  const [sorted, setSorted] = useState(false);
  const [mode, setMode] = useState<"pretty" | "minify">("pretty");
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    if (!input.trim()) return { ok: false as const, error: "Paste some JSON to start.", where: null };
    try {
      let parsed = JSON.parse(input);
      if (sorted) parsed = sortKeys(parsed);
      const space = mode === "minify" ? undefined : indent === "tab" ? "\t" : Number(indent);
      return { ok: true as const, output: JSON.stringify(parsed, null, space) };
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      return { ok: false as const, error: message, where: locate(input, message) };
    }
  }, [input, indent, sorted, mode]);
  useTrackUse("json-formatter", result.ok && input !== sample);

  async function copy() {
    if (!result.ok) return;
    await navigator.clipboard.writeText(result.output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  function download() {
    if (!result.ok) return;
    const url = URL.createObjectURL(new Blob([result.output], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "formatted.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="calc calc-stack">
      <div className="toolbar">
        <div className="segmented" role="radiogroup" aria-label="Output">
          <button type="button" role="radio" aria-checked={mode === "pretty"} className={mode === "pretty" ? "on" : ""} onClick={() => setMode("pretty")}>
            Format
          </button>
          <button type="button" role="radio" aria-checked={mode === "minify"} className={mode === "minify" ? "on" : ""} onClick={() => setMode("minify")}>
            Minify
          </button>
        </div>
        {mode === "pretty" ? (
          <select aria-label="Indent" value={indent} onChange={(e) => setIndent(e.target.value)}>
            <option value="2">2 spaces</option>
            <option value="4">4 spaces</option>
            <option value="tab">Tabs</option>
          </select>
        ) : null}
        <label className="check">
          <input type="checkbox" checked={sorted} onChange={(e) => setSorted(e.target.checked)} /> Sort keys
        </label>
      </div>
      <label htmlFor="json-in" className="sr-only">
        JSON input
      </label>
      <textarea
        id="json-in"
        className="code"
        spellCheck={false}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        rows={10}
      />
      <div aria-live="polite">
        {result.ok ? (
          <>
            <p className="status ok">
              Valid JSON · {bytes(new Blob([result.output]).size)}
            </p>
            <pre className="code out">{result.output}</pre>
            <div className="toolbar">
              <button type="button" className="btn" onClick={copy}>
                {copied ? "Copied" : "Copy"}
              </button>
              <button type="button" className="btn-ghost" onClick={download}>
                Download .json
              </button>
            </div>
          </>
        ) : (
          <p className="status bad">
            {result.where ? `Line ${result.where.line}, column ${result.where.col}: ` : ""}
            {result.error}
          </p>
        )}
      </div>
    </div>
  );
}

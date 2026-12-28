import Link from "next/link";
import type { ReactNode } from "react";
import { categories, type ToolEntry } from "@/lib/tools";

const paths: Record<string, ReactNode> = {
  "mortgage-calculator": <path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10M10 20v-5.5h4V20" />,
  "loan-calculator": (
    <>
      <rect x="3" y="6.5" width="18" height="11" rx="2" />
      <circle cx="12" cy="12" r="2.6" />
      <path d="M6.5 12h.01M17.5 12h.01" />
    </>
  ),
  "compound-interest-calculator": <path d="M4 4v16h16M7.5 15l3.5-4 3 2.5L19.5 7M15.5 7h4v4" />,
  "currency-converter": <path d="M4 8.5h15M15.5 5l3.5 3.5-3.5 3.5M20 15.5H5M8.5 12 5 15.5 8.5 19" />,
  "uae-gratuity-calculator": (
    <>
      <rect x="3" y="8" width="18" height="12" rx="2" />
      <path d="M8.5 8V5.5h7V8M3 13h18" />
    </>
  ),
  "vat-gst-calculator": (
    <>
      <path d="M18.5 5.5l-13 13" />
      <circle cx="7.5" cy="7.5" r="2.5" />
      <circle cx="16.5" cy="16.5" r="2.5" />
    </>
  ),
  "json-formatter": (
    <path d="M8.5 4C6 4 7.5 10 4 12c3.5 2 2 8 4.5 8M15.5 4c2.5 0 1 6 4.5 8-3.5 2-2 8-4.5 8" />
  ),
  "date-calculator": (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 10h17M8 3v4M16 3v4M9 15h6" />
    </>
  ),
  "age-calculator": <path d="M5 20v-8h14v8M3 20h18M8 12V9M12 12V9M16 12V9M8 6v.5M12 6v.5M16 6v.5" />,
  "stamp-duty-calculator": <path d="M3 11.5 12 4l9 7.5M5.5 10v10h13V10M9.5 17l5-5M10 12.5h.01M14 16.5h.01" />,
  "percentage-calculator": <path d="M19 5 5 19M7.5 5.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM16.5 14.5a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />,
  "hourly-to-salary-calculator": <path d="M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM12 8v4l3 2" />,
  "image-compressor": (
    <>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
      <circle cx="9" cy="10" r="1.6" />
      <path d="m4 17 5-4.5 4 3.5 3-2.5 4.5 4" />
    </>
  ),
};

/** Pay calculators are told apart by their currency. */
const glyphs: Record<string, string> = {
  "uk-take-home-pay-calculator": "£",
  "us-paycheck-calculator": "$",
  "australia-pay-calculator": "A$",
  "canada-pay-calculator": "C$",
  "us-sales-tax-calculator": "$%",
};

export function ToolIcon({ tool }: { tool: ToolEntry }) {
  return (
    <span className="tool-icon" data-cat={tool.category} aria-hidden>
      {glyphs[tool.slug] ?? (
        <svg
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {paths[tool.slug]}
        </svg>
      )}
    </span>
  );
}

export function ToolCard({ tool, showCategory = false }: { tool: ToolEntry; showCategory?: boolean }) {
  return (
    <Link href={`/tools/${tool.slug}`} className="tool-card">
      <ToolIcon tool={tool} />
      <span className="tool-card-body">
        {showCategory ? <span className="tool-card-cat">{categories[tool.category].label}</span> : null}
        <span className="tool-card-name">{tool.name}</span>
        <span className="tool-card-short">{tool.short}</span>
      </span>
    </Link>
  );
}

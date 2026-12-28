import { notFound } from "next/navigation";
import { AuPayCalculator } from "@/components/tools/au-pay";
import { CaPayCalculator } from "@/components/tools/ca-pay";
import { DateCalculator } from "@/components/tools/date-calculator";
import { LoanCalculator } from "@/components/tools/loan";
import { MortgageCalculator } from "@/components/tools/mortgage";
import { PercentageCalculator } from "@/components/tools/percentage";
import { StampDutyCalculator } from "@/components/tools/stamp-duty";
import { UkPayCalculator } from "@/components/tools/uk-pay";
import { UsPayCalculator } from "@/components/tools/us-pay";
import { isoDate } from "@/lib/dates";
import { today } from "@/lib/events";
import { currentUsYear } from "@/lib/figures";
import { getTool } from "@/lib/tools";
import { widgets } from "@/lib/widgets";

export const revalidate = 86400;
export const dynamicParams = false;

export function generateStaticParams() {
  return widgets.map((w) => ({ slug: w.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return {
    title: getTool(slug).name,
    // The tool's own page is the one for search.
    robots: { index: false, follow: true },
    alternates: { canonical: `/tools/${slug}` },
  };
}

function calculator(slug: string) {
  switch (slug) {
    case "uk-take-home-pay-calculator":
      return <UkPayCalculator />;
    case "us-paycheck-calculator":
      return <UsPayCalculator defaultYear={currentUsYear().year} />;
    case "canada-pay-calculator":
      return <CaPayCalculator />;
    case "australia-pay-calculator":
      return <AuPayCalculator />;
    case "mortgage-calculator":
      return <MortgageCalculator />;
    case "loan-calculator":
      return <LoanCalculator />;
    case "stamp-duty-calculator":
      return <StampDutyCalculator />;
    case "percentage-calculator":
      return <PercentageCalculator />;
    case "date-calculator":
      return <DateCalculator serverDate={isoDate(today())} />;
    default:
      return notFound();
  }
}

export default async function Embed({ params }: Props) {
  const { slug } = await params;
  const tool = getTool(slug);
  return (
    <main className="embed">
      <p className="embed-title">{tool.name}</p>
      <div className="tool-box">{calculator(slug)}</div>
      <p className="embed-credit">
        Estimates only. <a href={`https://toolfolio.page/tools/${slug}`} target="_blank">How it works on Toolfolio</a>
      </p>
    </main>
  );
}

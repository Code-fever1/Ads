import { ToolPage } from "@/components/tool-page";
import { VatCalculator } from "@/components/tools/vat";
import { salesTax } from "@/lib/figures";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "VAT & GST Calculator: Add or Remove VAT (UK 20%, UAE 5%, SG 9%, AU 10%)",
  description:
    "Add or remove VAT, GST or HST in one click. Current rates for the UK, UAE, Singapore, Australia and every Canadian province, plus any custom rate.",
  path: "/tools/vat-gst-calculator",
});

const faqs = [
  {
    q: "How do I remove VAT from a price?",
    a: "Divide the price by 1 plus the rate. For UK VAT at 20%, divide by 1.2: £120 ÷ 1.2 = £100 before VAT, so the VAT is £20. Don't just take 20% off, because that gives £96, which is wrong.",
  },
  {
    q: "How do I add VAT to a price?",
    a: "Multiply by 1 plus the rate. £100 plus 20% VAT is £100 × 1.2 = £120.",
  },
  {
    q: "What is the GST rate in Singapore?",
    a: "9%, since 1 January 2024.",
  },
  {
    q: "What sales tax applies in Canada?",
    a: "It depends on the province: 13% HST in Ontario, 14% in Nova Scotia, 15% in New Brunswick, Newfoundland and Labrador and Prince Edward Island, and 5% GST plus provincial sales tax elsewhere. Alberta and the territories charge only the 5% GST.",
  },
  {
    q: "Does the US have VAT?",
    a: "No. US states and cities charge sales tax instead, at rates that differ by location. Use our US sales tax calculator, which has every state's rate filled in.",
  },
];

export default function Page() {
  return (
    <ToolPage
      slug="vat-gst-calculator"
      lede="Add tax to a net price or take it out of a gross one, using current VAT, GST and HST rates for the UK, UAE, Singapore, Australia and Canada."
      tool={<VatCalculator />}
      faqs={faqs}
      figures={[salesTax.meta]}
      guide={
        <>
          <h2>Adding and removing tax</h2>
          <p>
            Choose <strong>Add tax</strong> when you have a price before tax, such as a quote or an invoice line,
            and want the total. Choose <strong>Remove tax</strong> when you have a shelf price or receipt total and
            want to know how much of it is tax. The calculator works the right way round in each case.
          </p>

          <h2>Standard rates at a glance</h2>
          <ul>
            <li>United Kingdom VAT: 20% standard, 5% reduced, 0% on most food and children&apos;s clothes.</li>
            <li>United Arab Emirates VAT: 5%.</li>
            <li>Singapore GST: 9%.</li>
            <li>Australia GST: 10%.</li>
            <li>Canada: 5% GST, or 13% to 15% HST in the harmonized provinces.</li>
          </ul>

          <h2>For freelancers and small businesses</h2>
          <p>
            If you&apos;re registered, show the net price, the tax and the total on every invoice. Each country
            sets a turnover threshold above which you must register, and the thresholds change from time to time,
            so check your tax office&apos;s current figure before you start charging tax.
          </p>
        </>
      }
    />
  );
}

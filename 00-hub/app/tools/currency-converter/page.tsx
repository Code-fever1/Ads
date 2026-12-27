import { ToolPage } from "@/components/tool-page";
import { CurrencyConverter } from "@/components/tools/currency";
import { getRates } from "@/lib/rates";
import { pageMeta } from "@/lib/seo";

// Rebuilt in the background at most every 6 hours, so the rates stay current without a deploy.
export const revalidate = 21600;

export const metadata = pageMeta({
  title: "Currency Converter: USD, GBP, EUR, CAD, AUD, SGD & AED Rates Today",
  description:
    "Convert between the US dollar, pound, euro, Canadian and Australian dollar, Singapore dollar, UAE dirham and more at today's European Central Bank reference rates.",
  path: "/tools/currency-converter",
});

const faqs = [
  {
    q: "Where do these exchange rates come from?",
    a: "They are the European Central Bank's euro reference rates, published once each working day around 16:00 Central European Time and converted to every pair here. The page refreshes them every few hours.",
  },
  {
    q: "Why does my bank give me a different rate?",
    a: "Banks, card networks and exchange bureaus add a margin to the market rate, and some add a fixed fee too. Comparing their rate with the reference rate here shows how much the margin costs you.",
  },
  {
    q: "How is the UAE dirham rate worked out?",
    a: "The dirham is pegged to the US dollar at 3.6725 AED per USD by the Central Bank of the UAE. Rates against other currencies follow from the dollar rate.",
  },
  {
    q: "Are rates updated at weekends?",
    a: "No. The ECB publishes on working days only, so over a weekend the converter shows Friday's rates and says which date they're for.",
  },
];

export default async function Page() {
  const rates = await getRates();
  return (
    <ToolPage
      slug="currency-converter"
      lede="Convert between 25 major currencies at today's reference rates. Your local currency is picked for you, and you can swap in one tap."
      tool={<CurrencyConverter rates={rates} />}
      faqs={faqs}
      guide={
        <>
          <h2>How to use the converter</h2>
          <p>
            Type an amount, choose the currency you have and the one you want, and the result appears straight
            away. The table underneath gives common amounts, which is handy for checking prices while you shop
            or travel. Use Swap to reverse the pair.
          </p>

          <h2>Getting a better rate when you pay</h2>
          <ul>
            <li>
              When a card machine or website abroad asks whether to pay in your home currency, choose the local
              currency. The &ldquo;home currency&rdquo; option, called dynamic currency conversion, usually adds 3% to
              7%.
            </li>
            <li>Cards with no foreign transaction fee save around 3% on every purchase abroad.</li>
            <li>Airport exchange desks tend to have the widest margins.</li>
          </ul>

          <h2>Reading a rate</h2>
          <p>
            If the converter shows &ldquo;1 USD = 0.75 GBP&rdquo;, one US dollar buys 0.75 pounds. The inverse, shown next to it,
            tells you how many dollars one pound buys. If the first number rises, the currency on the left has
            got stronger.
          </p>
        </>
      }
    />
  );
}

import Link from "next/link";
import { JsonLd, TopicIndex } from "@/components/chrome";
import { pages } from "@/data/pages";
import { faqJsonLd, itemListJsonLd } from "@/lib/jsonld";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

const faqs = [
  {
    question: "Is this a live lottery or betting site?",
    answer:
      "No. Lotbook is still finding legal approvals. It will be live only after those approvals exist. No tickets, wagers, or accounts are offered.",
  },
  {
    question: "What subjects does the reference cover?",
    answer:
      "Lottery, online lottery, betting, sports betting, odds, jackpots, raffles, sweepstakes, keno, bingo, parlays, casino terms, horse racing, esports betting, pools, syndicates, and fixed-odds versus exchanges.",
  },
  {
    question: "Where do privacy and ads rules live?",
    answer:
      "On the Toolfolio hub: https://toolfolio.page/privacy and https://toolfolio.page/disclosure. This subdomain does not carry its own ads.txt.",
  },
];

export const metadata = pageMeta({
  title: "Lottery and betting reference",
  description: site.description,
  path: "/",
  absoluteTitle: "Lottery and betting · pending legal approval · Lotbook",
  publishedTime: site.updated,
  modifiedTime: site.updated,
});

export default function Home() {
  return (
    <main>
      <JsonLd
        data={itemListJsonLd(
          "Lottery and betting reference pages",
          "/",
          pages.map((page) => ({ name: page.title, path: `/${page.slug}` })),
        )}
      />
      <JsonLd data={faqJsonLd(faqs)} />
      <p className="kicker">Toolfolio · lottery.toolfolio.page</p>
      <h1>Lottery and betting coverage is not live yet.</h1>
      <p className="lede">
        Lotbook will explain lottery draws, sports betting, odds, jackpots, raffles, and the
        related words people search for. It is not a bookmaker, not a lottery counter, and not a
        casino. We are still finding the legal approvals those products require. Until the
        approvals exist, this website is a reference and nothing more.
      </p>
      <p className="dated">
        Last updated <time dateTime={site.updated}>9 Dec 2026</time>. We are not the operator.
      </p>

      <div className="grid">
        <article className="prose">
          <h2>What these pages are for</h2>
          <p>
            Searchers use a cluster of words for the same family of products: lottery, lotto,
            online lottery, betting, wagering, sports betting, sportsbook, odds, lines, jackpots,
            raffles, sweepstakes, keno, bingo, parlays, accumulators, horse racing, esports
            betting, pools, and syndicates. Each desk below defines one of those words, says who
            is normally allowed to sell it, and repeats the limit: Lotbook does not sell it.
          </p>
          <p>
            A full explanation is not a soft launch. There is no bet slip, no ticket checkout, no
            live price, and no list of offshore books. If a sentence would only make sense as an
            offer, it is not on the page.
          </p>
          <h2>What “will be live” means</h2>
          <p>
            Live means a named license, a named territory, and an age rule, written on the page
            that would actually offer a product. We do not have that paper. “Soon” is not a date.
            The <Link href="/legal-status">legal status</Link> page is the one to read before any
            other desk.
          </p>
          <h2>Questions people ask</h2>
          <div className="faq">
            {faqs.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </article>
        <aside className="panel">
          <h2>Not offered</h2>
          <p>No lottery tickets.</p>
          <p>No sportsbook and no live odds.</p>
          <p>No casino, slots, or sweepstakes play.</p>
          <p>No deposits, accounts, or tips.</p>
          <p>
            Read <Link href="/responsible-play">responsible play</Link> if the subject is already
            causing harm. This site cannot set a limit because it holds no balance.
          </p>
        </aside>
      </div>

      <h2>Lottery, betting, and the related desks</h2>
      <TopicIndex />
    </main>
  );
}

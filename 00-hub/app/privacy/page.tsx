import { pageMeta } from "@/lib/seo";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata = pageMeta({
  title: "Privacy",
  description: "How toolfolio.page and its sites handle data, cookies, analytics and advertising, and how to opt out.",
  path: "/privacy",
});

const UPDATED = "2026-12-27";

export default function PrivacyPage() {
  return (
    <main className="prose">
      <h1>Privacy</h1>
      <p className="small">
        Last updated <time dateTime={UPDATED}>27 December 2026</time>. Applies to toolfolio.page and its
        subdomains, including Kiln (kiln.toolfolio.page) and Rolepaper (rolepaper.toolfolio.page).
      </p>

      <h2>Who we are and how to contact us</h2>
      <p>
        Toolfolio is an independent publisher. For any privacy question, or to ask about data we may hold,
        email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>

      <h2>What you type into our tools</h2>
      <p>
        Calculators and file tools run in your browser. The numbers you enter and the files you choose are not
        sent to us or stored by us. The currency converter downloads public exchange rates, which doesn&apos;t
        involve any of your data.
      </p>

      <h2>Analytics</h2>
      <p>
        We use Google Tag Manager (container GTM-MHVKR5DM) and Google Analytics to count visits and see which
        tools are used, as one network across toolfolio.page and its subdomains. When you get a result from a
        tool, we record that the tool was used, never what you entered. These services use cookies with the
        domain toolfolio.page.
      </p>

      <h2>Advertising</h2>
      <p>
        Pages on this network may show ads from Google AdSense. Third-party vendors, including Google, use
        cookies to serve ads based on your previous visits to this website or other websites. Google&apos;s use of
        advertising cookies enables it and its partners to serve ads to you based on your visits to this site
        and/or other sites on the internet.
      </p>
      <p>
        You can opt out of personalised advertising by visiting{" "}
        <a href="https://www.google.com/settings/ads" rel="noopener" target="_blank">
          Google Ads Settings
        </a>
        . You can also opt out of some third-party vendors&apos; use of cookies for personalised advertising at{" "}
        <a href="http://www.aboutads.info/choices/" rel="noopener" target="_blank">
          aboutads.info
        </a>
        .
      </p>

      <h2 id="choices">Your choices</h2>
      <p>
        If you visit from the European Economic Area, the United Kingdom or Switzerland, advertising and
        analytics cookies stay off until you choose in our consent message. You can change that choice at any
        time with the &ldquo;Privacy choices&rdquo; link at the bottom of every page, or by clearing this
        site&apos;s data in your browser. Elsewhere, you can block or delete cookies in your browser settings and use
        the opt-out links above.
      </p>

      <h2>Other sites</h2>
      <p>
        Job listings on Rolepaper and tools reviewed on Kiln link to other companies&apos; websites. We don&apos;t
        receive your applications or payment details, and those sites have their own privacy policies.
      </p>
    </main>
  );
}

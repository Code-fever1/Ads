import { CONTACT_EMAIL } from "@/lib/site";
import { pageMeta } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description:
    "How Kiln handles data: no user accounts, Google Analytics cookies to count visits, and possible Google AdSense advertising.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <main>
      <p className="section-label">Privacy</p>
      <h1 style={{ fontFamily: "var(--font-body)", fontSize: "clamp(2rem,4vw,3rem)", margin: "0 0 0.75rem" }}>
        Privacy policy
      </h1>
      <article className="prose">
        <p>
          Kiln is a static informational directory. We do not offer user accounts, logins, comment
          sections, or personal data collection forms, and we never sell or rent visitor data.
        </p>

        <h2>Analytics &amp; cookies</h2>
        <p>
          Kiln uses Google Tag Manager (container GTM-MHVKR5DM) and Google Analytics to count visits and see
          which pages are used, as one network with toolfolio.page. These services use cookies with the domain
          toolfolio.page.
        </p>

        <h2>Advertising</h2>
        <p>
          Pages on this site may show ads from Google AdSense. Third-party vendors, including Google, use
          cookies to serve ads based on your previous visits to this website or other websites. You can opt out
          of personalised advertising in{" "}
          <a href="https://www.google.com/settings/ads" rel="noopener" target="_blank">
            Google Ads Settings
          </a>
          , or block or delete cookies in your browser.
        </p>

        <h2>Outbound links</h2>
        <p>
          When you click through to a tool vendor&rsquo;s official website, that vendor&rsquo;s own
          privacy policy applies. Network-wide privacy details are also published on{" "}
          <a href="https://toolfolio.page/privacy">toolfolio.page/privacy</a>.
        </p>

        <h2>Questions</h2>
        <p>
          Contact <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> with any privacy
          questions.
        </p>
      </article>
    </main>
  );
}

# Multi-niche SEO sites

Apex domain: **toolfolio.page**

| Folder | Site | Live URL | Niche |
| --- | --- | --- | --- |
| `00-hub` | Toolfolio | https://toolfolio.page | Calculators, pay after tax, dates and holidays |
| `01-ai-tools` | Kiln | https://toolfolio.page/ai | AI tools directory and API prices |
| `02-jobs` | Rolepaper | https://toolfolio.page/jobs | Tech / electrical jobs aggregator |
| `03-gaming-deals` | Floor Price | later | Gaming / gadget deals |
| `04-lottery` | Lotbook | retired | Every address answers 410 Gone |

Each site is a separate Vercel project so one cannot take another down. The hub serves `/ai` and `/jobs` by
rewriting to the other two apps (Next.js multi-zones, `00-hub/next.config.ts`); they set a matching `basePath`.
The `kiln.` and `rolepaper.` subdomains are the rewrite origins and forward visitors to the new addresses, so
keep their DNS records and domains in Vercel. In code, link between sites with `https://toolfolio.page/...`.

Daily routine and automation: [agents/DAILY.md](./agents/DAILY.md).

SEO, AdSense, and new-site checklist: **[SEO_RECORD.md](./SEO_RECORD.md)**. Read it before adding a folder or ad tags.

## Name.com DNS (required)

Nameservers are currently Name.com (`ns1bcp.name.com` …). Add two CNAME records:

| Type | Host | Value |
| --- | --- | --- |
| CNAME | `kiln` | `cname.vercel-dns.com` |
| CNAME | `rolepaper` | `cname.vercel-dns.com` |
| CNAME | `lottery` | `cname.vercel-dns.com` |

Do not point both sites at one Vercel project.

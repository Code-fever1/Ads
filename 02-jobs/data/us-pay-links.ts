/** Role pages that have a matching US pay page on toolfolio.page (BLS occupation data). */
const developer = { slug: "software-developer", label: "software developer" };
const web = { slug: "web-developer", label: "web developer" };
const data = { slug: "data-scientist", label: "data scientist" };
const security = { slug: "information-security-analyst", label: "information security analyst" };

export const usPayLinks: Record<string, { slug: string; label: string }> = {
  "software-jobs": developer,
  "backend-developer-jobs": developer,
  "fullstack-developer-jobs": developer,
  "python-developer-jobs": developer,
  "java-developer-jobs": developer,
  "golang-developer-jobs": developer,
  "nodejs-developer-jobs": developer,
  "typescript-developer-jobs": developer,
  "rust-developer-jobs": developer,
  "mobile-developer-jobs": developer,
  "ios-developer-jobs": developer,
  "android-developer-jobs": developer,
  "frontend-developer-jobs": web,
  "react-developer-jobs": web,
  "web-developer-jobs": web,
  "data-scientist-jobs": data,
  "machine-learning-jobs": data,
  "cybersecurity-jobs": security,
  "security-analyst-jobs": security,
  "qa-engineer-jobs": { slug: "qa-tester", label: "QA tester" },
  "electrical-engineer-jobs": { slug: "electrical-engineer", label: "electrical engineer" },
};

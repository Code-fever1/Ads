import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <p className="kicker">Missing page</p>
      <h1>That lottery or betting URL is not on this desk.</h1>
      <p className="lede">
        Lotbook is not live and does not keep placeholder offers. Use the home index, or read the
        legal status.
      </p>
      <p>
        <Link href="/">All desks</Link> · <Link href="/legal-status">Legal status</Link>
      </p>
    </main>
  );
}

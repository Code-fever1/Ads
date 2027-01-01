import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>That page is not here</h1>
      <p>
        Job listings link to the original posting. See the <Link href="/latest">current table</Link>.
      </p>
    </main>
  );
}

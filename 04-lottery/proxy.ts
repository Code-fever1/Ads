/**
 * Lotbook is retired: every address answers 410 Gone so search engines drop it.
 * The pages stay in the repository; delete this file to serve them again.
 */
export function proxy() {
  return new Response(
    '<!doctype html><meta charset="utf-8"><title>Gone</title><p>This site has closed. <a href="https://toolfolio.page">Go to Toolfolio</a>.</p>',
    { status: 410, headers: { "Content-Type": "text/html; charset=utf-8" } },
  );
}

export const config = { matcher: "/:path*" };

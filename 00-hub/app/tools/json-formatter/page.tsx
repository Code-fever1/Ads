import { ToolPage } from "@/components/tool-page";
import { JsonFormatter } from "@/components/tools/json-formatter";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "JSON Formatter & Validator: Beautify, Minify and Find Errors",
  description:
    "Free online JSON formatter and validator. Pretty-print or minify JSON, sort keys, and see the exact line and column of any syntax error. Runs in your browser.",
  path: "/tools/json-formatter",
});

const faqs = [
  {
    q: "Is my JSON sent to a server?",
    a: "No. Parsing and formatting happen in your browser with JavaScript, so you can safely paste API responses or config files.",
  },
  {
    q: "What are the most common JSON errors?",
    a: "A trailing comma after the last item, single quotes instead of double quotes, keys without quotes, and comments. JSON allows none of these, even though JavaScript does.",
  },
  {
    q: "What does minify do?",
    a: "It removes all spaces and line breaks that aren't inside strings, which makes the file smaller for sending over a network. The data stays exactly the same.",
  },
  {
    q: "Why sort keys?",
    a: "Sorted keys make two JSON files easier to compare in a diff, because the same keys appear in the same order.",
  },
];

export default function Page() {
  return (
    <ToolPage
      slug="json-formatter"
      lede="Paste JSON to format it, check it's valid, minify it or sort its keys. Errors point to the exact line and column. Nothing leaves your browser."
      tool={<JsonFormatter />}
      faqs={faqs}
      guide={
        <>
          <h2>How to format JSON</h2>
          <ol>
            <li>Paste your JSON into the box. Formatting happens as you type.</li>
            <li>Choose 2 spaces, 4 spaces or tabs, or switch to Minify.</li>
            <li>Copy the result or download it as a .json file.</li>
          </ol>

          <h2>Fixing invalid JSON</h2>
          <p>
            When the JSON can&apos;t be parsed, the message shows where the parser stopped. The real mistake is
            often just before that point, such as a missing comma at the end of the previous line or a quote that
            was never closed. A few rules catch most errors:
          </p>
          <ul>
            <li>Strings and keys need double quotes: <code>{`{"name": "Ana"}`}</code>.</li>
            <li>No comma after the last item in an object or array.</li>
            <li>
              Only <code>true</code>, <code>false</code> and <code>null</code> are allowed as bare words. There is
              no <code>undefined</code> or <code>NaN</code>.
            </li>
          </ul>

          <h2>Large files</h2>
          <p>
            Because everything runs on your device, files of several megabytes format in about a second on a
            modern laptop. Very large files may be slow on older phones.
          </p>
        </>
      }
    />
  );
}

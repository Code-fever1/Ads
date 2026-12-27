import { ToolPage } from "@/components/tool-page";
import { ImageCompressor } from "@/components/tools/image-compressor";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "Image Compressor: Reduce JPG, PNG & WebP Size Online, Free",
  description:
    "Compress and resize JPG, PNG and WebP images in your browser. Batch up to 30 photos, pick the quality and size, and download. Your images are never uploaded.",
  path: "/tools/image-compressor",
});

const faqs = [
  {
    q: "Are my images uploaded anywhere?",
    a: "No. Compression runs in your browser using the canvas built into it. Your photos never leave your device, which also makes it fast.",
  },
  {
    q: "Which format should I choose?",
    a: "WebP gives the smallest files at the same visual quality and works in every current browser. Choose JPG for the widest compatibility, such as email attachments or older software. Choose PNG for screenshots or graphics where you need sharp edges or transparency.",
  },
  {
    q: "What quality setting should I use?",
    a: "75% to 80% is a good default for photos. The difference from the original is hard to see, and files are often 60% to 90% smaller. Go lower for thumbnails.",
  },
  {
    q: "Does compressing remove location data?",
    a: "Yes. Re-encoding the image drops EXIF metadata, including camera details and GPS location, which is useful before sharing photos online.",
  },
  {
    q: "Can it open iPhone HEIC photos?",
    a: "Only in browsers that can display HEIC, such as Safari. Elsewhere, export the photo as JPG first.",
  },
];

export default function Page() {
  return (
    <ToolPage
      slug="image-compressor"
      lede="Make photos and images smaller for websites, email and forms. Choose the quality and maximum width, then download. Images stay on your device."
      tool={<ImageCompressor />}
      faqs={faqs}
      guide={
        <>
          <h2>How to compress images</h2>
          <ol>
            <li>Choose one or more images. You can select up to 30 at once.</li>
            <li>Set the quality, the maximum width and the format.</li>
            <li>Download each image. Changing a setting re-compresses them all straight away.</li>
          </ol>

          <h2>Why size matters</h2>
          <p>
            A photo straight from a phone is often 3 to 5 MB and 4,000 pixels wide, far more than a web page or
            upload form needs. Many job sites, visa portals and online shops cap uploads at 1 or 2 MB. Resizing to
            1920 pixels and saving at 75% quality usually brings a photo under 500 KB.
          </p>

          <h2>For website owners</h2>
          <p>
            Images are usually the heaviest part of a page, and large ones slow down how fast your main content
            appears, which Google measures as Largest Contentful Paint. Serving WebP images at the size they&apos;re
            actually shown is one of the quickest ways to make a site load faster on mobile.
          </p>
        </>
      }
    />
  );
}

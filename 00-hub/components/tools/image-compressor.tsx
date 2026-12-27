"use client";

import { useEffect, useState } from "react";
import { bytes } from "@/lib/format";
import { useTrackUse } from "./shared";

type Item = {
  id: string;
  name: string;
  before: number;
  after?: number;
  url?: string;
  outName?: string;
  width?: number;
  height?: number;
  error?: string;
};

type OutFormat = "image/jpeg" | "image/webp" | "image/png";

async function compress(file: File, quality: number, maxWidth: number, format: OutFormat) {
  const bitmap = await createImageBitmap(file);
  const scale = maxWidth > 0 && bitmap.width > maxWidth ? maxWidth / bitmap.width : 1;
  const w = Math.round(bitmap.width * scale);
  const h = Math.round(bitmap.height * scale);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas not available");
  if (format === "image/jpeg") {
    ctx.fillStyle = "#fff"; // JPEG has no transparency
    ctx.fillRect(0, 0, w, h);
  }
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  const blob: Blob | null = await new Promise((resolve) => canvas.toBlob(resolve, format, quality));
  if (!blob) throw new Error("This browser can't write that format");
  return { blob, w, h };
}

const ext: Record<OutFormat, string> = { "image/jpeg": "jpg", "image/webp": "webp", "image/png": "png" };

export function ImageCompressor() {
  const [items, setItems] = useState<Item[]>([]);
  const [quality, setQuality] = useState(0.75);
  const [maxWidth, setMaxWidth] = useState("1920");
  const [format, setFormat] = useState<OutFormat>("image/webp");
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);

  useTrackUse("image-compressor", items.some((i) => i.after));

  useEffect(() => {
    if (!files.length) return;
    let cancelled = false;
    (async () => {
      setBusy(true);
      const next: Item[] = [];
      for (const file of files) {
        const id = `${file.name}-${file.size}-${file.lastModified}`;
        try {
          const { blob, w, h } = await compress(file, quality, parseInt(maxWidth, 10) || 0, format);
          const base = file.name.replace(/\.[^.]+$/, "");
          next.push({
            id,
            name: file.name,
            before: file.size,
            after: blob.size,
            url: URL.createObjectURL(blob),
            outName: `${base}-compressed.${ext[format]}`,
            width: w,
            height: h,
          });
        } catch (e) {
          next.push({ id, name: file.name, before: file.size, error: e instanceof Error ? e.message : "Couldn't read this file" });
        }
      }
      if (!cancelled) {
        setItems((old) => {
          old.forEach((o) => o.url && URL.revokeObjectURL(o.url));
          return next;
        });
        setBusy(false);
      } else {
        next.forEach((o) => o.url && URL.revokeObjectURL(o.url));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [files, quality, maxWidth, format]);

  const totalBefore = items.reduce((s, i) => s + i.before, 0);
  const totalAfter = items.reduce((s, i) => s + (i.after ?? i.before), 0);

  return (
    <div className="calc calc-stack">
      <label className="dropzone">
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif,image/bmp"
          multiple
          onChange={(e) => setFiles(Array.from(e.target.files ?? []).slice(0, 30))}
        />
        <span className="dz-title">Choose images</span>
        <span className="dz-sub">JPG, PNG, WebP, GIF or BMP, up to 30 at once. They stay on your device.</span>
      </label>

      <div className="toolbar wrap">
        <label className="slider">
          Quality {Math.round(quality * 100)}%
          <input
            type="range"
            min={0.3}
            max={0.95}
            step={0.05}
            value={quality}
            onChange={(e) => setQuality(Number(e.target.value))}
            disabled={format === "image/png"}
          />
        </label>
        <label>
          Max width{" "}
          <select value={maxWidth} onChange={(e) => setMaxWidth(e.target.value)}>
            <option value="0">Keep size</option>
            <option value="3840">3840 px (4K)</option>
            <option value="2560">2560 px</option>
            <option value="1920">1920 px</option>
            <option value="1280">1280 px</option>
            <option value="800">800 px</option>
          </select>
        </label>
        <label>
          Save as{" "}
          <select value={format} onChange={(e) => setFormat(e.target.value as OutFormat)}>
            <option value="image/webp">WebP (smallest)</option>
            <option value="image/jpeg">JPG</option>
            <option value="image/png">PNG (lossless)</option>
          </select>
        </label>
      </div>

      <div aria-live="polite">
        {busy ? <p className="status">Compressing…</p> : null}
        {items.length ? (
          <>
            <p className="status ok">
              {bytes(totalBefore)} → {bytes(totalAfter)}
              {totalBefore > 0 ? ` (${Math.round((1 - totalAfter / totalBefore) * 100)}% smaller)` : ""}
            </p>
            <ul className="file-list">
              {items.map((i) => (
                <li key={i.id}>
                  <span className="file-name">{i.name}</span>
                  {i.error ? (
                    <span className="status bad">{i.error}</span>
                  ) : (
                    <>
                      <span className="file-meta">
                        {bytes(i.before)} → {bytes(i.after ?? 0)} · {i.width}×{i.height}
                      </span>
                      <a className="btn" href={i.url} download={i.outName}>
                        Download
                      </a>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </div>
    </div>
  );
}

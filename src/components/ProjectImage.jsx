import { useEffect, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const memo = new Map(); // url -> image (or null) so each URL is only asked once per visit

async function lookup(url) {
  if (memo.has(url)) return memo.get(url);
  try {
    const res = await fetch(`${API_URL}/project-image?url=${encodeURIComponent(url)}`);
    const { image } = await res.json();
    memo.set(url, image || null);
  } catch {
    return null; // don't memo network errors, allow a retry later
  }
  return memo.get(url);
}

/**
 * Shows a project preview.
 * Priority: manual `image` -> og:image of `demo` site -> og:image of `github` repo.
 */
function ProjectImage({ title, image, demo, github, className = "", fallback }) {
  const [src, setSrc] = useState(image || null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (image || !API_URL) return;
    let cancelled = false;
    (async () => {
      for (const url of [demo, github]) {
        if (!url) continue;
        const found = await lookup(url);
        if (found) {
          if (!cancelled) setSrc(found);
          return;
        }
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [image, demo, github]);

  if (!src || failed) return fallback;

  return (
    <img
      src={src}
      alt={`${title} preview`}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export default ProjectImage;

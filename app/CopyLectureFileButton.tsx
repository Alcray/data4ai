import { useEffect, useState } from "react";

const lectureFiles = import.meta.glob<string>("../content/lectures/*.qmd", {
  query: "?raw",
  import: "default",
});

function copyWithSelection(text: string) {
  const focused = document.activeElement;
  const selection = window.getSelection();
  const ranges = selection
    ? Array.from({ length: selection.rangeCount }, (_, index) =>
      selection.getRangeAt(index).cloneRange())
    : [];
  const field = document.createElement("textarea");
  field.value = text;
  field.readOnly = true;
  field.style.position = "fixed";
  field.style.opacity = "0";
  field.style.top = "0";
  field.style.left = "0";
  document.body.append(field);
  try {
    field.focus({ preventScroll: true });
    field.select();
    if (!document.execCommand("copy")) throw new Error("Copy was blocked");
  } finally {
    field.remove();
    if (focused instanceof HTMLElement) focused.focus({ preventScroll: true });
    selection?.removeAllRanges();
    ranges.forEach(range => selection?.addRange(range));
  }
}

export default function CopyLectureFileButton({ fileName }: { fileName: string }) {
  const [text, setText] = useState<string | null>(null);
  const [status, setStatus] = useState<"ready" | "copying" | "copied" | "error">("ready");
  const [loadFailed, setLoadFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const load = lectureFiles["../content/lectures/" + fileName];
    if (!load) return;
    void load().then(
      source => { if (!cancelled) setText(source); },
      () => { if (!cancelled) setLoadFailed(true); },
    );
    return () => { cancelled = true; };
  }, [fileName]);

  useEffect(() => {
    if (status !== "copied") return;
    const timer = window.setTimeout(() => setStatus("ready"), 2500);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copyFile() {
    if (text === null) return;
    setStatus("copying");
    try {
      try {
        if (!navigator.clipboard?.writeText) throw new Error("Use selection copy");
        await navigator.clipboard.writeText(text);
      } catch {
        copyWithSelection(text);
      }
      setStatus("copied");
    } catch {
      setStatus("error");
    }
  }

  const label = loadFailed ? "File unavailable"
    : status === "copying" ? "Copying…"
    : status === "copied" ? "Copied full file"
    : status === "error" ? "Copy failed—retry"
    : "Copy full file";

  return (
    <button
      type="button"
      className="lecture-copy-file-button"
      title={`Copy the complete ${fileName} source file`}
      disabled={text === null || status === "copying"}
      onClick={() => void copyFile()}
    >
      <span aria-live="polite">{label}</span>
    </button>
  );
}

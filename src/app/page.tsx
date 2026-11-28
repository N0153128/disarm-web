"use client";

import { useEffect, useRef, useState } from "react";

function FadeSection({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [ratio, setRatio] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setRatio(entry.intersectionRatio);
        }
      },
      { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Map ratio to opacity: 0→0, ramps to 1 by 0.3 ratio, stays 1 until 0.7, then fades
  const opacity = Math.min(1, ratio / 0.25);
  const translateY = (1 - Math.min(1, ratio / 0.25)) * 24;

  return (
    <div
      ref={ref}
      id={id}
      className={className}
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        transition: "opacity 0.4s ease-out, transform 0.4s ease-out",
        willChange: "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    if (stored === "dark") {
      setDark(true);
      document.documentElement.classList.add("dark");
    }
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="rounded-lg border border-stone-300 dark:border-neutral-700 p-2 text-stone-500 dark:text-neutral-400 transition-colors hover:bg-stone-100 dark:hover:bg-neutral-800"
    >
      {dark ? (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-4 w-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386l-1.591 1.591M21 12h-2.25m-.386 6.364l-1.591-1.591M12 18.75V21m-4.773-4.227l-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" />
        </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-4 w-4">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 006.002-2.082 9.718 9.718 0 003-3.916z" />
        </svg>
      )}
    </button>
  );
}

const ACCEPTED_TYPES =
  "image/png,image/jpeg,image/webp,image/gif,audio/*,video/mp4,video/x-matroska,video/webm,video/quicktime,.mkv,.aif,.aiff,.au,.txt,.json,.log";

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function fileKind(file: File) {
  if (file.type.startsWith("image/")) return "Image";
  if (file.type.startsWith("audio/")) return "Audio";
  if (file.type.startsWith("video/")) return "Video";
  return "Text";
}

function MediaDropzone() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);

  function addFiles(list: FileList | null) {
    if (!list) return;
    setFiles((prev) => [...prev, ...Array.from(list)]);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div
        role="button"
        tabIndex={0}
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          addFiles(e.dataTransfer.files);
        }}
        className={`group relative flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-14 text-center transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 dark:focus-visible:ring-neutral-500 ${
          dragging
            ? "border-stone-500 dark:border-neutral-400 bg-stone-100 dark:bg-neutral-800/60 scale-[1.01]"
            : "border-stone-300 dark:border-neutral-700 bg-white/60 dark:bg-neutral-900/60 hover:border-stone-400 dark:hover:border-neutral-500 hover:bg-white dark:hover:bg-neutral-900"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={ACCEPTED_TYPES}
          className="hidden"
          onChange={(e) => {
            addFiles(e.target.files);
            e.target.value = "";
          }}
        />
        <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-stone-100 to-stone-200 dark:from-neutral-800 dark:to-neutral-700 shadow-sm transition-transform ${dragging ? "-translate-y-1" : "group-hover:-translate-y-0.5"}`}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-7 w-7 text-stone-600 dark:text-neutral-300">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
          </svg>
        </div>
        <p className="text-base font-semibold text-stone-900 dark:text-neutral-100">
          {dragging ? "Drop to disarm" : "Drag & drop files here"}
        </p>
        <p className="mt-1 text-sm text-stone-500 dark:text-neutral-400">
          or <span className="font-medium text-stone-900 dark:text-neutral-100 underline underline-offset-4">browse</span> your device
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-1.5">
          {["PNG", "JPEG", "WebP", "GIF", "MP3", "FLAC", "MP4", "MKV", "WebM", "TXT", "JSON"].map((fmt) => (
            <span key={fmt} className="rounded bg-stone-100 dark:bg-neutral-800 px-2 py-0.5 text-[10px] font-mono text-stone-500 dark:text-neutral-400">
              {fmt}
            </span>
          ))}
        </div>
      </div>

      {files.length > 0 && (
        <div className="mt-6 overflow-hidden rounded-xl border border-stone-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-left">
          <div className="flex items-center justify-between border-b border-stone-200 dark:border-neutral-800 px-5 py-3">
            <span className="text-sm font-medium text-stone-900 dark:text-neutral-100">
              {files.length} file{files.length === 1 ? "" : "s"} queued
            </span>
            <button
              onClick={() => setFiles([])}
              className="text-xs text-stone-500 dark:text-neutral-400 transition-colors hover:text-stone-900 dark:hover:text-neutral-100"
            >
              Clear all
            </button>
          </div>
          <ul className="divide-y divide-stone-100 dark:divide-neutral-800">
            {files.map((file, i) => (
              <li key={`${file.name}-${i}`} className="flex items-center gap-4 px-5 py-3">
                <span className="w-14 shrink-0 rounded bg-stone-100 dark:bg-neutral-800 px-2 py-0.5 text-center text-[10px] font-mono text-stone-500 dark:text-neutral-400">
                  {fileKind(file)}
                </span>
                <span className="min-w-0 flex-1 truncate text-sm text-stone-700 dark:text-neutral-300">
                  {file.name}
                </span>
                <span className="shrink-0 text-xs font-mono text-stone-400 dark:text-neutral-500">
                  {formatBytes(file.size)}
                </span>
                <button
                  onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))}
                  aria-label={`Remove ${file.name}`}
                  className="shrink-0 rounded p-1 text-stone-400 dark:text-neutral-500 transition-colors hover:bg-stone-100 dark:hover:bg-neutral-800 hover:text-stone-900 dark:hover:text-neutral-100"
                >
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
                    <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                  </svg>
                </button>
              </li>
            ))}
          </ul>
          <div className="border-t border-stone-200 dark:border-neutral-800 px-5 py-4">
            <button
              type="button"
              className="w-full rounded-lg bg-stone-900 dark:bg-neutral-100 px-6 py-3 text-sm font-semibold text-stone-50 dark:text-neutral-900 transition-all hover:bg-stone-800 dark:hover:bg-neutral-300"
            >
              Disarm Files
            </button>
          </div>
        </div>
      )}

      <p className="mt-4 text-center text-xs text-stone-400 dark:text-neutral-500">
        Files never leave your browser in this demo.
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Navbar ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-stone-200 dark:border-neutral-800 bg-stone-50/80 dark:bg-neutral-950/80 backdrop-blur-md transition-colors">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <span className="text-xl font-bold tracking-tight text-stone-900 dark:text-neutral-100">
            disarm
          </span>

          <div className="flex items-center gap-4 sm:gap-6">
            <a href="#how-it-works" className="hidden text-sm text-stone-500 dark:text-neutral-400 transition-colors hover:text-stone-900 dark:hover:text-neutral-100 sm:inline">
              How It Works
            </a>
            <a href="#try-it" className="hidden text-sm text-stone-500 dark:text-neutral-400 transition-colors hover:text-stone-900 dark:hover:text-neutral-100 sm:inline">
              Try It
            </a>
            <a href="#principles" className="hidden text-sm text-stone-500 dark:text-neutral-400 transition-colors hover:text-stone-900 dark:hover:text-neutral-100 sm:inline">
              Principles
            </a>
            <ThemeToggle />
            <a href="https://github.com" className="rounded-lg bg-stone-900 dark:bg-neutral-100 px-4 py-2 text-sm font-medium text-stone-50 dark:text-neutral-900 transition-colors hover:bg-stone-800 dark:hover:bg-neutral-300">
              View on GitHub
            </a>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative flex flex-1 flex-col items-center justify-center px-6 pt-32 pb-24 text-center overflow-hidden">
        {/* Dot grid background */}
        <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-50" />

        {/* Radial gradient glow */}
        <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-stone-300/40 dark:bg-neutral-700/20 blur-[100px]" />

        {/* Animated shield icon */}
        <div className="relative mb-10 animate-float">
          <div className="absolute inset-0 rounded-full bg-stone-300/50 dark:bg-neutral-600/30 blur-xl glow-ring" />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-stone-200 dark:border-neutral-700 bg-white/80 dark:bg-neutral-900/80 shadow-lg dark:shadow-neutral-900/50 backdrop-blur-sm">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-9 w-9 text-stone-700 dark:text-neutral-300">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l7.5 4.5v5.25c0 4.148-3.07 7.818-7.5 9.75-4.43-1.932-7.5-5.602-7.5-9.75V7.5L12 3z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 12l1.5 1.5 3-3" />
            </svg>
          </div>
        </div>

        <h1 className="relative max-w-2xl text-4xl font-bold leading-tight tracking-tight text-stone-900 dark:text-neutral-100 sm:text-5xl md:text-6xl">
          Trust Nothing.
          <br />
          <span className="bg-gradient-to-r from-stone-900 via-stone-600 to-stone-900 dark:from-neutral-100 dark:via-neutral-400 dark:to-neutral-100 bg-clip-text text-transparent">
            Re-encode Everything.
          </span>
        </h1>

        <p className="relative mt-6 max-w-lg text-lg leading-relaxed text-stone-500 dark:text-neutral-400">
          An open-source pre-processing library that sits between user uploads
          and your application. Every file is destroyed and rebuilt from scratch
          — whatever was hiding doesn&apos;t survive the trip.
        </p>

        <div className="relative mt-10 flex flex-col gap-3 sm:flex-row">
          <a href="https://github.com" className="group rounded-lg bg-stone-900 dark:bg-neutral-100 px-6 py-3 text-sm font-semibold text-stone-50 dark:text-neutral-900 transition-all hover:bg-stone-800 dark:hover:bg-neutral-300 hover:shadow-lg hover:shadow-stone-900/10 dark:hover:shadow-neutral-100/10 hover:-translate-y-0.5">
            View on GitHub
          </a>
          <a href="#how-it-works" className="rounded-lg border border-stone-300 dark:border-neutral-700 px-6 py-3 text-sm font-semibold text-stone-600 dark:text-neutral-300 transition-all hover:border-stone-400 dark:hover:border-neutral-500 hover:text-stone-900 dark:hover:text-neutral-100 hover:shadow-md hover:shadow-stone-200/50 dark:hover:shadow-neutral-900/50 hover:-translate-y-0.5">
            How It Works
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="relative mt-16 flex flex-col items-center gap-2 text-stone-400 dark:text-neutral-600">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <svg className="h-4 w-4 animate-bounce" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 14l-5-5h10l-5 5z" clipRule="evenodd" />
          </svg>
        </div>
      </section>

      {/* ── The Problem ── */}
      <FadeSection className="relative px-6 py-24 border-t border-stone-200 dark:border-neutral-800 transition-colors overflow-hidden">
        {/* Subtle side gradient */}
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-stone-200/60 dark:bg-neutral-800/30 blur-[80px]" />

        <div className="relative mx-auto max-w-2xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-stone-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-1.5 text-xs font-medium text-stone-500 dark:text-neutral-400 shadow-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            The Problem
          </div>
          <h2 className="mb-6 text-2xl font-bold tracking-tight text-stone-900 dark:text-neutral-100 sm:text-3xl">
            Every Upload Is a Handshake with the Unknown
          </h2>
          <p className="text-base leading-relaxed text-stone-500 dark:text-neutral-400">
            A JPEG can carry executable shellcode in its metadata. An MP3 can
            embed scripts in ID3 tags. An MKV can smuggle payloads inside codec
            headers. Most applications just accept these files, validate the MIME
            type, and hope for the best.
          </p>
          <p className="mt-6 inline-block rounded-lg bg-stone-100 dark:bg-neutral-800/60 px-5 py-2.5 text-base font-medium text-stone-900 dark:text-neutral-100 border border-stone-200 dark:border-neutral-700">
            Hope is not a security strategy.
          </p>
        </div>
      </FadeSection>

      {/* ── How It Works ── */}
      <FadeSection id="how-it-works" className="relative px-6 py-24 border-t border-stone-200 dark:border-neutral-800 transition-colors overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-80 w-80 rounded-full bg-stone-200/50 dark:bg-neutral-800/20 blur-[80px]" />

        <div className="relative mx-auto max-w-5xl">
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-1.5 text-xs font-medium text-stone-500 dark:text-neutral-400 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              The Approach
            </div>
          </div>
          <h2 className="mb-4 text-center text-2xl font-bold tracking-tight text-stone-900 dark:text-neutral-100 sm:text-3xl">
            Destroy &amp; Rebuild
          </h2>
          <p className="mx-auto mb-14 max-w-2xl text-center text-stone-500 dark:text-neutral-400">
            Not scanning. Not parsing. Not stripping.{" "}
            <span className="text-stone-900 dark:text-neutral-100 font-medium">Re-encoding.</span> The
            original byte stream is obliterated. What comes out is a new file —
            structurally unrecognizable to the original.
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Images */}
            <div className="gradient-border group rounded-xl border border-stone-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-7 transition-all hover:shadow-lg hover:shadow-stone-200/50 dark:hover:shadow-neutral-900/50 hover:-translate-y-1">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-stone-100 to-stone-200 dark:from-neutral-800 dark:to-neutral-700 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6 text-stone-600 dark:text-neutral-300">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                </svg>
              </div>
              <h3 className="mb-2 text-base font-semibold text-stone-900 dark:text-neutral-100">
                Images via OpenCV
              </h3>
              <p className="text-sm leading-relaxed text-stone-500 dark:text-neutral-400">
                PNG, JPEG, WebP, GIF — re-encoded through OpenCV. The original
                byte stream is obliterated. Every injected payload, every
                steganographic trick, every malformed header — gone.
              </p>
              <div className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-stone-100 dark:bg-neutral-800 px-2.5 py-1 text-xs font-mono text-stone-500 dark:text-neutral-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                48ms avg
              </div>
            </div>

            {/* Audio/Video */}
            <div className="gradient-border group rounded-xl border border-stone-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-7 transition-all hover:shadow-lg hover:shadow-stone-200/50 dark:hover:shadow-neutral-900/50 hover:-translate-y-1">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-stone-100 to-stone-200 dark:from-neutral-800 dark:to-neutral-700 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6 text-stone-600 dark:text-neutral-300">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                </svg>
              </div>
              <h3 className="mb-2 text-base font-semibold text-stone-900 dark:text-neutral-100">
                Audio &amp; Video via FFmpeg
              </h3>
              <p className="text-sm leading-relaxed text-stone-500 dark:text-neutral-400">
                MP3, OGG, FLAC, WAV, AIF, AU, MP4, MKV, WebM, MOV — decoded and
                re-encoded through FFmpeg. Codec-validated, bitrate-checked,
                rebuilt from decoded data.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["MP3", "FLAC", "MP4", "MKV", "WebM"].map((fmt) => (
                  <span key={fmt} className="rounded bg-stone-100 dark:bg-neutral-800 px-2 py-0.5 text-[10px] font-mono text-stone-500 dark:text-neutral-400">
                    {fmt}
                  </span>
                ))}
                <span className="rounded bg-stone-100 dark:bg-neutral-800 px-2 py-0.5 text-[10px] font-mono text-stone-400 dark:text-neutral-500">
                  +7
                </span>
              </div>
            </div>

            {/* Text */}
            <div className="gradient-border group rounded-xl border border-stone-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-7 transition-all hover:shadow-lg hover:shadow-stone-200/50 dark:hover:shadow-neutral-900/50 hover:-translate-y-1">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-stone-100 to-stone-200 dark:from-neutral-800 dark:to-neutral-700 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="h-6 w-6 text-stone-600 dark:text-neutral-300">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H7.5M9 14.25l3-3m0 0l3 3m-3-3v8.25M7.5 3.375h-1.125A1.875 1.875 0 004.5 5.25v13.5a1.875 1.875 0 001.875 1.875h11.25A1.875 1.875 0 0019.5 18.75V7.873a1.875 1.875 0 00-.549-1.326L14.573 2.17A1.875 1.875 0 0013.246 1.5H7.5z" />
                </svg>
              </div>
              <h3 className="mb-2 text-base font-semibold text-stone-900 dark:text-neutral-100">
                Text via Encoding Normalisation
              </h3>
              <p className="text-sm leading-relaxed text-stone-500 dark:text-neutral-400">
                Plain text, JSON, logs — normalized through Unicode
                normalisation and entity escaping. HTML injection, shell command
                injection, and downstream script execution are neutralized.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {["TXT", "JSON", "LOG"].map((fmt) => (
                  <span key={fmt} className="rounded bg-stone-100 dark:bg-neutral-800 px-2 py-0.5 text-[10px] font-mono text-stone-500 dark:text-neutral-400">
                    {fmt}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </FadeSection>

      {/* ── Try It ── */}
      <FadeSection id="try-it" className="relative px-6 py-24 border-t border-stone-200 dark:border-neutral-800 transition-colors overflow-hidden">
        <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-30" />
        <div className="relative mx-auto max-w-5xl">
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-1.5 text-xs font-medium text-stone-500 dark:text-neutral-400 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
              Try It
            </div>
          </div>
          <h2 className="mb-4 text-center text-2xl font-bold tracking-tight text-stone-900 dark:text-neutral-100 sm:text-3xl">
            Drop a File. Watch It Rebuild.
          </h2>
          <p className="mx-auto mb-12 max-w-xl text-center text-stone-500 dark:text-neutral-400">
            Images, audio, video or text — hand it over and get back a clean,
            freshly encoded copy.
          </p>
          <MediaDropzone />
        </div>
      </FadeSection>

      {/* ── Principles ── */}
      <FadeSection id="principles" className="relative px-6 py-24 border-t border-stone-200 dark:border-neutral-800 transition-colors overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-stone-200/40 dark:bg-neutral-800/20 blur-[80px]" />

        <div className="relative mx-auto max-w-5xl">
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-1.5 text-xs font-medium text-stone-500 dark:text-neutral-400 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              Core Values
            </div>
          </div>
          <h2 className="mb-4 text-center text-2xl font-bold tracking-tight text-stone-900 dark:text-neutral-100 sm:text-3xl">
            The Principles
          </h2>
          <p className="mx-auto mb-14 max-w-2xl text-center text-stone-500 dark:text-neutral-400">
            Six rules that govern every line of code.
          </p>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { num: "I", title: "Trust Nothing", body: "Not the filename. Not the extension. Not the MIME type. Not the magic bytes. Every file is hostile until validated against a whitelist and re-encoded through a controlled pipeline." },
              { num: "II", title: "Whitelist, Don\u2019t Blacklist", body: "Blacklists are a losing game. There\u2019s always a new exploit, a new encoding trick. If it\u2019s not on the whitelist, it doesn\u2019t get in. Period." },
              { num: "III", title: "Performance Is Not Optional", body: "A sanitisation layer that takes 500ms per file is a sanitisation layer that gets disabled. Images process in 48ms. That\u2019s invisible to the user. That\u2019s the target." },
              { num: "IV", title: "Fail Closed", body: "Unknown format, corrupted headers, oversized file \u2014 the answer is always reject. A false rejection is an inconvenience. A false acceptance is a breach." },
              { num: "V", title: "Simplicity Is Security", body: "Every line of code is an attack surface. Every dependency is a supply chain risk. We use OpenCV and FFmpeg because nobody writes their own codecs. Everything else is our code \u2014 readable, auditable, explainable." },
              { num: "VI", title: "Open Source Is Mandatory", body: "Closed-source security is a contradiction. If you can\u2019t read the code, you can\u2019t verify the claims. We ship source. We document decisions. We welcome scrutiny." },
            ].map((p) => (
              <div key={p.num} className="group rounded-xl border border-stone-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 transition-all hover:shadow-md hover:shadow-stone-200/50 dark:hover:shadow-neutral-900/50">
                <div className="flex items-start gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-stone-100 dark:bg-neutral-800 text-xs font-bold text-stone-500 dark:text-neutral-400 font-mono">
                    {p.num}
                  </span>
                  <div>
                    <h3 className="mb-1.5 text-sm font-semibold text-stone-900 dark:text-neutral-100">
                      {p.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-stone-500 dark:text-neutral-400">
                      {p.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeSection>

      {/* ── Pipeline ── */}
      <FadeSection className="relative px-6 py-24 border-t border-stone-200 dark:border-neutral-800 transition-colors overflow-hidden">
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-stone-200/40 dark:bg-neutral-800/20 blur-[80px]" />

        <div className="relative mx-auto max-w-2xl">
          <div className="mb-6 flex justify-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-4 py-1.5 text-xs font-medium text-stone-500 dark:text-neutral-400 shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-500" />
              Security Model
            </div>
          </div>
          <h2 className="mb-4 text-center text-2xl font-bold tracking-tight text-stone-900 dark:text-neutral-100 sm:text-3xl">
            The Pipeline
          </h2>
          <p className="mx-auto mb-12 max-w-xl text-center text-stone-500 dark:text-neutral-400">
            Every stage is a gate. Fail any gate, the file is rejected. Pass all
            gates, the file is re-encoded. The re-encoding is the actual
            sanitisation — everything before it is defence in depth.
          </p>

          <div className="relative flex flex-col items-center">
            {/* Vertical connecting line */}
            <div aria-hidden="true" className="absolute top-6 bottom-6 left-1/2 -translate-x-1/2 w-px bg-gradient-to-b from-stone-300 via-stone-300 to-emerald-400 dark:from-neutral-700 dark:via-neutral-700 dark:to-emerald-600" />

            {[
              { step: "Format Whitelist Check", icon: "reject if unknown format" },
              { step: "Size Limit Check", icon: "reject if oversized" },
              { step: "MIME Validation", icon: "reject if MIME mismatch" },
              { step: "Codec Validation", icon: "reject if codec not whitelisted" },
              { step: "Bitrate / Sample Rate Check", icon: "reject if exceeds limits" },
              { step: "Re-encode", icon: "destroy original, rebuild" },
            ].map((item, i) => (
              <div key={item.step} className="relative flex flex-col items-center mb-4 last:mb-0 w-full">
                {/* Pulse dot on the line */}
                <div className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10">
                  <div className="h-3 w-3 rounded-full border-2 border-white dark:border-neutral-950 bg-stone-400 dark:bg-neutral-500 pulse-dot" style={{ animationDelay: `${i * 0.3}s` }} />
                </div>

                <div className="relative z-20 flex items-center gap-3 rounded-xl border border-stone-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-5 py-3.5 w-full max-w-sm shadow-sm transition-all hover:shadow-md hover:shadow-stone-200/50 dark:hover:shadow-neutral-900/50">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-stone-100 dark:bg-neutral-800 text-[10px] font-mono font-bold text-stone-500 dark:text-neutral-400">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-medium text-stone-800 dark:text-neutral-200 block">
                      {item.step}
                    </span>
                    <span className="text-[11px] text-stone-400 dark:text-neutral-500">
                      {item.icon}
                    </span>
                  </div>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 shrink-0 text-emerald-500/80 dark:text-emerald-400/60">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            ))}

            {/* Clean file output */}
            <div className="relative z-20 mt-2 w-full max-w-sm">
              <div className="rounded-xl border-2 border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30 px-5 py-4 text-center shadow-md shadow-emerald-100/50 dark:shadow-emerald-900/20">
                <div className="flex items-center justify-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 text-emerald-600 dark:text-emerald-400">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                  </svg>
                  <span className="text-sm font-bold text-emerald-800 dark:text-emerald-300">
                    Clean File
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </FadeSection>

      {/* ── Who It's For ── */}
      <FadeSection id="contact" className="relative px-6 py-24 border-t border-stone-200 dark:border-neutral-800 transition-colors overflow-hidden">
        <div aria-hidden="true" className="dot-grid pointer-events-none absolute inset-0 opacity-30" />
        <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[500px] rounded-full bg-stone-200/50 dark:bg-neutral-800/20 blur-[80px]" />

        <div className="relative mx-auto max-w-2xl rounded-2xl border border-stone-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-900/80 p-10 text-center sm:p-14 backdrop-blur-sm shadow-xl shadow-stone-200/30 dark:shadow-neutral-900/30">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-stone-200 dark:border-neutral-800 bg-stone-50 dark:bg-neutral-800 px-4 py-1.5 text-xs font-medium text-stone-500 dark:text-neutral-400">
            <span className="h-1.5 w-1.5 rounded-full bg-stone-500 dark:bg-neutral-400" />
            Who It&apos;s For
          </div>
          <h2 className="mb-4 text-2xl font-bold tracking-tight text-stone-900 dark:text-neutral-100 sm:text-3xl">
            Built for Developers Who Accept Uploads
          </h2>
          <p className="mb-4 text-stone-500 dark:text-neutral-400">
            Security teams who need an auditable, measurable layer. Solo builders
            who can&apos;t afford a security team but can&apos;t afford a breach either.
            Anyone who&apos;s looked at a user-uploaded file and thought:{" "}
            <span className="italic text-stone-700 dark:text-neutral-300">
              what&apos;s actually in this thing?
            </span>
          </p>
          <p className="mb-8 text-sm text-stone-400 dark:text-neutral-500">
            File comes in. Gets validated. Gets re-encoded. Clean file comes
            out. Original is destroyed. No virus scanning. No sandboxing. No
            cloud dependency. No subscription.
          </p>

          <a href="https://github.com" className="inline-block rounded-lg bg-stone-900 dark:bg-neutral-100 px-8 py-3 text-sm font-semibold text-stone-50 dark:text-neutral-900 transition-all hover:bg-stone-800 dark:hover:bg-neutral-300 hover:shadow-lg hover:shadow-stone-900/10 dark:hover:shadow-neutral-100/10 hover:-translate-y-0.5">
            Get Started on GitHub
          </a>
        </div>
      </FadeSection>

      {/* ── Footer ── */}
      <footer className="border-t border-stone-200 dark:border-neutral-800 px-6 py-8 transition-colors">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="text-sm text-stone-400 dark:text-neutral-500">
            &copy; {new Date().getFullYear()} disarm. Open source forever.
          </span>
          <div className="flex gap-6">
            <a href="https://github.com" className="text-sm text-stone-400 dark:text-neutral-500 transition-colors hover:text-stone-700 dark:hover:text-neutral-300">
              GitHub
            </a>
            <a href="#" className="text-sm text-stone-400 dark:text-neutral-500 transition-colors hover:text-stone-700 dark:hover:text-neutral-300">
              License
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

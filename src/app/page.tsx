"use client";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* ── Navbar ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-800/60 bg-gray-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-xl font-bold tracking-tight text-white">
            Disarm
          </span>

          <div className="flex items-center gap-6">
            <a
              href="#features"
              className="hidden text-sm text-gray-400 transition-colors hover:text-white sm:inline"
            >
              Features
            </a>
            <a
              href="#contact"
              className="hidden text-sm text-gray-400 transition-colors hover:text-white sm:inline"
            >
              Contact
            </a>
            <a
              href="#contact"
              className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-medium text-gray-950 transition-colors hover:bg-cyan-400"
            >
              Get Started
            </a>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative flex flex-1 flex-col items-center justify-center px-6 pt-32 pb-20 text-center">
        {/* Glow effect */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[480px] w-[640px] rounded-full bg-cyan-500/10 blur-[120px]"
        />

        {/* Shield icon */}
        <div className="relative mb-8">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            className="h-16 w-16 text-cyan-400"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 3l7.5 4.5v5.25c0 4.148-3.07 7.818-7.5 9.75-4.43-1.932-7.5-5.602-7.5-9.75V7.5L12 3z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.75 12l1.5 1.5 3-3"
            />
          </svg>
        </div>

        <h1 className="relative max-w-3xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl md:text-6xl">
          Neutralize Threats Hidden in&nbsp;Your&nbsp;Files
        </h1>

        <p className="relative mt-6 max-w-xl text-lg text-gray-400">
          Disarm uses Content Disarm &amp; Reconstruction (CDR) to strip
          malicious content from documents, images, and media — delivering clean,
          safe files without compromising usability.
        </p>

        <div className="relative mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#contact"
            className="rounded-lg bg-cyan-500 px-6 py-3 text-sm font-semibold text-gray-950 transition-colors hover:bg-cyan-400"
          >
            Get Started
          </a>
          <a
            href="#features"
            className="rounded-lg border border-gray-700 px-6 py-3 text-sm font-semibold text-gray-300 transition-colors hover:border-gray-500 hover:text-white"
          >
            Learn More
          </a>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-4 text-center text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Why Disarm?
          </h2>
          <p className="mx-auto mb-16 max-w-2xl text-center text-gray-400">
            Enterprise-grade file sanitisation that keeps your organisation safe
            without slowing you down.
          </p>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1 */}
            <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-8 transition-colors hover:border-gray-700">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-500/10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  className="h-6 w-6 text-cyan-400"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 3l7.5 4.5v5.25c0 4.148-3.07 7.818-7.5 9.75-4.43-1.932-7.5-5.602-7.5-9.75V7.5L12 3z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                Deep File Sanitisation
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">
                Strips malicious content from documents, images, and media files.
                Every file is rebuilt from the ground up, ensuring only safe
                content passes through.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-8 transition-colors hover:border-gray-700">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-500/10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  className="h-6 w-6 text-cyan-400"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                Zero-Day Protection
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">
                Defends against unknown threats by removing potentially dangerous
                elements. No signatures needed — proactive protection by design.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-xl border border-gray-800 bg-gray-900/50 p-8 transition-colors hover:border-gray-700">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-500/10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.5}
                  className="h-6 w-6 text-cyan-400"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
                  />
                </svg>
              </div>
              <h3 className="mb-2 text-lg font-semibold text-white">
                Seamless Integration
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">
                API-first design that integrates into your existing workflows in
                minutes. SDKs, webhooks, and extensive documentation included.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA / Contact ── */}
      <section id="contact" className="px-6 py-24">
        <div className="mx-auto max-w-2xl rounded-2xl border border-gray-800 bg-gray-900/50 p-10 text-center sm:p-16">
          <h2 className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to Secure Your&nbsp;Files?
          </h2>
          <p className="mb-8 text-gray-400">
            Get in touch and we&apos;ll show you how Disarm can protect your
            organisation from file-borne threats.
          </p>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              placeholder="you@company.com"
              className="flex-1 rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-colors focus:border-cyan-500"
            />
            <button
              type="submit"
              className="rounded-lg bg-cyan-500 px-6 py-3 text-sm font-semibold text-gray-950 transition-colors hover:bg-cyan-400"
            >
              Request&nbsp;Demo
            </button>
          </form>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-gray-800/60 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
          <span className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Disarm. All rights reserved.
          </span>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-sm text-gray-500 transition-colors hover:text-gray-300"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-sm text-gray-500 transition-colors hover:text-gray-300"
            >
              Terms
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

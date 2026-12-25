import type { Metadata } from "next";

/**
 * The 404 page.
 *
 * It is the root layout's own boundary, so its tree travels in every page's payload. That is why it is small, brings
 * no style sheet and imports nothing: a sheet imported here would load on every page, and the pages of the two
 * designs have different ones. Its few rules stand on the elements.
 *
 * Its robots is noindex: without its own, the layout's "index, follow" would print beside the noindex Next adds.
 */
export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

const face = "var(--font-inter), system-ui, sans-serif";

export default function NotFound(): React.JSX.Element {
  return (
    <main
      style={{
        position: "fixed",
        inset: 0,
        display: "grid",
        placeContent: "center",
        justifyItems: "center",
        gap: 16,
        padding: 24,
        background: "#fff",
        color: "#0B0E24",
        font: `400 17px/1.6 ${face}`,
        textAlign: "center",
      }}
    >
      <h1
        style={{
          margin: 0,
          font: `500 clamp(34px, 4vw, 54px)/1.1 ${face}`,
          letterSpacing: "-.03em",
        }}
      >
        Page not found
      </h1>
      <p style={{ margin: 0, color: "#4A4F68" }}>It may have moved, or the link may be wrong.</p>
      {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full load: each part of the site has its own styles */}
      <a
        href="/"
        style={{
          marginTop: 12,
          padding: "13px 24px",
          borderRadius: 4,
          background: "#D93D12",
          color: "#fff",
          fontWeight: 500,
          lineHeight: "22px",
          textDecoration: "none",
        }}
      >
        Go to the home page
      </a>
    </main>
  );
}

import type { CSSProperties, JSX } from "react";

/** Every icon of the site, drawn once a page; `Icon` and `Badge` point at them. */
export function Sprite(): JSX.Element {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <path
          id="shield"
          d="M0,-45.925 L36.208,-32.038 L36.208,2.432 Q36.208,32.727 0,45.925 Q-36.208,32.727 -36.208,2.432 L-36.208,-32.038 Z"
        />
        <g
          id="i-caret"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9.4 6 6 6-6" />
        </g>
        <g id="i-check" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square">
          <path d="m5 12.6 4.6 4.6L19 7.4" />
        </g>
        <g
          id="i-constraints"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        >
          <path d="M4 7.4h10M18 7.4h2M4 16.6h6M14 16.6h6" />
          <circle cx="16" cy="7.4" r="2.2" />
          <circle cx="12" cy="16.6" r="2.2" />
        </g>
        <g
          id="i-workloads"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        >
          <rect x="3.4" y="3.4" width="7.2" height="7.2" rx="1.5" />
          <rect x="13.4" y="3.4" width="7.2" height="7.2" rx="1.5" />
          <rect x="3.4" y="13.4" width="7.2" height="7.2" rx="1.5" />
          <rect x="13.4" y="13.4" width="7.2" height="7.2" rx="1.5" />
        </g>
        <g id="i-nodes" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          <rect x="3" y="4" width="18" height="6.2" rx="1.6" />
          <rect x="3" y="13.8" width="18" height="6.2" rx="1.6" />
          <path d="M6.8 7.1h.01M6.8 16.9h.01" />
        </g>
        <g id="i-guard" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
          <path d="M12 3 4.8 5.9v5.4c0 4.5 3 8.2 7.2 9.7 4.2-1.5 7.2-5.2 7.2-9.7V5.9z" />
        </g>
        <g id="i-coin" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          <circle cx="12" cy="12" r="9" />
          <path d="M14.9 9.3c-.4-1-1.5-1.6-2.9-1.6-1.7 0-2.9.8-2.9 2.1 0 3 5.9 1.5 5.9 4.5 0 1.2-1.3 2-3 2-1.5 0-2.6-.6-3-1.700M12 6.100v11.8" />
        </g>
        <g
          id="i-chart"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 4v16h16M8 15l3.4-4.2 3 2.4 5.1-6.2" />
        </g>
        <g id="i-scan" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          <circle cx="10.8" cy="10.8" r="6.3" />
          <path d="m15.600 15.600 4.700 4.700" />
        </g>
        <g id="i-patch" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
          <g transform="rotate(-45 12 12)">
            <rect x="2" y="7.7" width="20" height="8.6" rx="4.3" />
            <path d="M8.3 7.700v8.600M15.7 7.700v8.600M12 10.900v.01M12 13.100v.01" />
          </g>
        </g>
        <g id="i-eye" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round">
          <path d="M2.4 12S5.9 5.7 12 5.7 21.6 12 21.6 12 18.1 18.3 12 18.3 2.4 12 2.4 12z" />
          <circle cx="12" cy="12" r="2.9" />
        </g>
        <g id="i-role" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="miter">
          <circle cx="8" cy="15.5" r="4.6" />
          <path d="M11.4 12.1 20.5 3M16 7.5l3.4 3.4M13.4 10.1l2 2" />
        </g>
        <g id="i-out" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5H4v15h15v-8M10.5 13.5 20 4M13.8 4H20v6.2" />
        </g>
        <g id="i-lock" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4.5 10.5h15V21h-15zM8 10.5V7a4 4 0 0 1 8 0v3.5M12 14v3.4" />
        </g>
        <g id="i-signed" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 3h9.5L19 7.5V21H5zM14 3v5h5M8.6 14.6l2.4 2.4 4.6-5" />
        </g>
        <g id="i-data" fill="none" stroke="currentColor" strokeWidth="1.5">
          <ellipse cx="12" cy="5.8" rx="7.5" ry="2.8" />
          <path d="M4.5 5.8v12.4c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8V5.8M4.5 12c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8" />
        </g>
        <g id="i-person" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="7.8" r="4.3" />
          <path d="M4 21c.4-4.6 3.6-7 8-7s7.600 2.400 8 7" />
        </g>
        <g id="i-arrow" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 12h15M13 6l6 6-6 6" />
        </g>
        <g id="i-ext" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M7 17 17 7M8.500 7H17v8.500" />
        </g>
        <g id="i-copy" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M8.500 8.500H20V20H8.500zM15.500 5V4H4v11.500h1" />
        </g>
        <g id="i-down" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 4v11M7 10.500l5 5 5-5M4.500 20h15" />
        </g>
        <g id="i-mail" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 5.500h18v13H3zM3 6l9 7 9-7" />
        </g>
        <g id="i-cal" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 5.500h16V20H4zM4 10h16M8.500 3v4.500M15.500 3v4.500" />
        </g>
        <g id="i-chat" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 4.500h16v11.500h-8.500L7 20v-4H4zM8.500 8.800h7M8.500 11.800h4.500" />
        </g>
        <g id="i-book" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 6.500C10 5 7 4.500 3.500 4.500v13.500c3.500 0 6.500.5 8.500 2 2-1.500 5-2 8.500-2V4.500C17 4.500 14 5 12 6.500zM12 6.500V20" />
        </g>
        <g id="i-help" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="8.800" />
          <path d="M9.300 9.600c0-1.500 1.200-2.500 2.700-2.500s2.700 1 2.700 2.400c0 1.900-2.700 2-2.700 4.100M12 16.200v.9" />
        </g>
        <g id="i-tool" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M20 7.300a5 5 0 0 1-6.600 5.800L7 19.500 4.500 17l6.400-6.400A5 5 0 0 1 16.700 4l-2.900 2.900 .4 2.900 2.900.4z" />
        </g>
        <g id="i-term" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 4.500h18v15H3zM7 9l3.200 3L7 15M12.500 15h4.500" />
        </g>
        <g id="i-code" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M8.500 7 3.500 12l5 5M15.500 7l5 5-5 5" />
        </g>
        <g id="i-doc" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 3h9.500L19 7.500V21H5zM14 3v5h5M8.500 12h7M8.500 16h7" />
        </g>
        <g id="i-globe" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="8.800" />
          <path d="M3.200 12h17.600M12 3.200c2.600 2.500 3.900 5.400 3.900 8.800s-1.300 6.300-3.900 8.800c-2.600-2.500-3.900-5.400-3.900-8.800S9.400 5.700 12 3.200z" />
        </g>
        <g id="i-pin" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 21c4.500-4.600 6.700-8 6.700-11a6.700 6.700 0 0 0-13.400 0c0 3 2.200 6.400 6.700 11z" />
          <circle cx="12" cy="9.800" r="2.400" />
        </g>
        <g id="i-clock" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="12" cy="12" r="8.800" />
          <path d="M12 7v5.300l3.700 2.200" />
        </g>
        <g id="i-people" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="9" cy="8.500" r="3.500" />
          <path d="M2.500 19.500c.4-3.700 2.900-5.800 6.500-5.800s6.100 2.100 6.500 5.800M15.500 5.300a3.500 3.500 0 0 1 0 6.500M17.800 14.200c2.200.8 3.500 2.600 3.800 5.300" />
        </g>
        <g id="i-hand" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3 7h4.500l4.500 2 4.500-2H21v9h-2.500L12.500 20 5.500 16H3zM12 9l-3.500 3.500 2 1.500 3-2 5 4" />
        </g>
        <g id="i-gift" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 9h16v4H4zM5.500 13v7.500h13V13M12 9v11.500M12 9C9.500 9 7.500 8 7.500 6.200 7.500 3.500 11 3.500 12 9c1-5.500 4.500-5.500 4.500-2.800C16.500 8 14.500 9 12 9z" />
        </g>
        <g id="i-star" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="m12 3.500 2.600 5.500 6 .8-4.400 4.100 1.100 6L12 17l-5.300 2.900 1.100-6L3.400 9.800l6-.8z" />
        </g>
        <g id="i-tag" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M3.500 12.500V4h8.500l8.500 8.500-8.500 8.500z" />
          <circle cx="8" cy="8.500" r="1.400" />
        </g>
        <g id="i-cloud" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M7 18.500a4.500 4.500 0 0 1-.4-9 6 6 0 0 1 11.500 1.600 3.800 3.800 0 0 1-.6 7.400z" />
        </g>
        <g id="i-moon" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M19.500 14.500A8.500 8.500 0 0 1 9.500 4.500a8.500 8.500 0 1 0 10 10z" />
        </g>
        <g id="i-bolt" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M13 3 5 13.500h6L10.500 21l8.500-11h-6z" />
        </g>
        <g id="i-swap" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 8.500h15M15 4.500l4 4-4 4M20 15.500H5M9 11.500l-4 4 4 4" />
        </g>
        <g id="i-calc" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5 3h14v18H5zM8.500 6.500h7v3h-7zM8.500 13.500h.01M12 13.500h.01M15.500 13.500h.01M8.500 17h.01M12 17h.01M15.500 17h.01" />
        </g>
        <g id="i-news" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 4.500h13V20H6a2 2 0 0 1-2-2zM17 9h3.500v9a2 2 0 0 1-2 2H16M7.500 8.500h6v3.500h-6zM7.500 15.500h6" />
        </g>
        <g id="i-flag" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M5.500 21V4M5.500 4.500h13l-3 4 3 4h-13" />
        </g>
        <g id="i-key" fill="none" stroke="currentColor" strokeWidth="1.5">
          <circle cx="8" cy="15.500" r="4.600" />
          <path d="M11.400 12.100 20.500 3M16 7.500l3.400 3.400" />
        </g>
        <g id="i-eyeoff" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M4 4l16 16M9.500 6.200A8.600 8.600 0 0 1 12 5.800c6 0 9.500 6.200 9.500 6.200a17 17 0 0 1-3 3.700M6.300 8A17 17 0 0 0 2.500 12S6 18.200 12 18.200c1.600 0 3-.4 4.200-1" />
        </g>
        <g id="i-shieldok" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 3 4.800 5.900v5.400c0 4.500 3 8.200 7.200 9.700 4.200-1.500 7.200-5.200 7.200-9.700V5.900zM8.600 11.800l2.500 2.500 4.500-4.800" />
        </g>
      </defs>
    </svg>
  );
}

export type IconName =
  | "caret"
  | "check"
  | "constraints"
  | "workloads"
  | "nodes"
  | "guard"
  | "coin"
  | "chart"
  | "scan"
  | "patch"
  | "eye"
  | "role"
  | "out"
  | "lock"
  | "signed"
  | "data"
  | "person"
  | "arrow"
  | "ext"
  | "copy"
  | "down"
  | "mail"
  | "cal"
  | "chat"
  | "book"
  | "help"
  | "tool"
  | "term"
  | "code"
  | "doc"
  | "globe"
  | "pin"
  | "clock"
  | "people"
  | "hand"
  | "gift"
  | "star"
  | "tag"
  | "cloud"
  | "moon"
  | "bolt"
  | "swap"
  | "calc"
  | "news"
  | "flag"
  | "key"
  | "eyeoff"
  | "shieldok";

export function Icon({ name, className }: { name: IconName; className?: string }): JSX.Element {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <use href={`#i-${name}`} />
    </svg>
  );
}

/** The three blues from left to right; `warm` is the one that is told now. */
export type Shade = 1 | 2 | 3 | "warm";
const shades: Record<Shade, string> = { 1: "#0660BA", 2: "#0375DA", 3: "#3D9BEE", warm: "#EE4B20" };

/** The shield of the logo with a white icon in it. Without a shade the sheet colours it. */
export function Badge({ icon, shade }: { icon: IconName; shade?: Shade }): JSX.Element {
  return (
    <svg
      className="badge"
      style={shade ? ({ "--b": shades[shade] } as CSSProperties) : undefined}
      viewBox="-37 -47 74 94"
      aria-hidden="true"
      focusable="false"
    >
      <use href="#shield" />
      <use href={`#i-${icon}`} transform="translate(-22.8 -25) scale(1.9)" />
    </svg>
  );
}

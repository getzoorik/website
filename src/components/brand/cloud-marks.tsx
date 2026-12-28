import type { JSX } from "react";

/**
 * The marks of what the product runs on: Azure, AWS and Kubernetes.
 *
 * They live here rather than beside one feature because more than one surface
 * draws them: the footer, the marketplace buttons and the product mark. Each
 * takes the class its surface gives it.
 *
 * All of them are `aria-hidden`: each sits beside a real text label. Each also
 * carries a stable `data-mark` naming its platform, because an aria-hidden SVG
 * has no text: it is how a test tells an Azure mark from a Kubernetes one.
 */

interface CloudMarkProps {
  readonly className?: string;
}

/**
 * The Microsoft Azure logo.
 *
 * 🔴 THE GRADIENT IDS ARE A REQUIRED PARAMETER, NOT A CONSTANT. `url(#id)`
 * resolves against the DOCUMENT, so two copies of this mark on one page that
 * share an id both paint with whichever gradient the browser saw first. Making the suffix an argument means
 * another copy cannot be added without being given one.
 */
export function AzureMark({
  idSuffix,
  className,
}: CloudMarkProps & { readonly idSuffix: string }): JSX.Element {
  const a = `azA-${idSuffix}`;
  const c = `azC-${idSuffix}`;
  return (
    <svg className={className} data-mark="azure" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={a} x1="7.3" y1="1.06" x2="3.7" y2="11.7" gradientUnits="userSpaceOnUse">
          <stop stopColor="#114A8B" />
          <stop offset="1" stopColor="#0669BC" />
        </linearGradient>
        <linearGradient
          id={c}
          x1="7.98"
          y1="0.75"
          x2="11.96"
          y2="11.28"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#3CCBF4" />
          <stop offset="1" stopColor="#2892DF" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${a})`}
        d="M6.36 1.19h4.78L6.18 15.9a.76.76 0 0 1-.72.52H1.73a.76.76 0 0 1-.72-1L5.64 1.71a.76.76 0 0 1 .72-.52z"
      />
      <path
        fill="#0078D4"
        d="M13.32 11.08H5.7a.35.35 0 0 0-.24.61l4.9 4.57a.76.76 0 0 0 .52.2h4.29z"
      />
      <path
        fill={`url(#${c})`}
        d="M12.29 1.71a.76.76 0 0 0-.72-.52H6.42a.76.76 0 0 1 .72.52l4.64 13.68a.76.76 0 0 1-.72 1.01h5.15a.76.76 0 0 0 .72-1.01z"
      />
    </svg>
  );
}

/**
 * The AWS smile. One drawing, two crops, because the mock frames it twice:
 *
 *   `badge`  tight on the arrow, so it sits on the Azure mark's baseline in the
 *            "Built for" tag rather than towering over it;
 *   `chip`   the sprite's looser box, with air above and below, which is what a
 *            chip is sized against.
 */
const AWS_VIEW_BOX = {
  badge: "5.2 22.2 29.2 11.9",
  chip: "5.2 20.2 29.2 15.9",
} as const;

export function AwsMark({
  className,
  crop = "chip",
}: CloudMarkProps & { readonly crop?: keyof typeof AWS_VIEW_BOX }): JSX.Element {
  return (
    <svg
      className={className}
      data-mark="aws"
      viewBox={AWS_VIEW_BOX[crop]}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M6 26.5c4.3 3 10.2 4.5 15.6 4.5 3.6 0 7.6-.75 11.3-2.3.55-.25 1 .35.47.75-3.3 2.45-8.1 3.75-12.2 3.75-5.8 0-11-2.15-15-5.7-.3-.3-.03-.7.33-.5z"
        fill="#FF9900"
      />
      <path
        d="M31.4 24.9c-.5-.65-3.3-.3-4.55-.15-.38.05-.44-.28-.1-.52 2.23-1.57 5.9-1.12 6.32-.59.43.53-.11 4.2-2.2 5.96-.32.27-.63.13-.49-.23.47-1.2 1.52-3.83 1.02-4.47z"
        fill="#FF9900"
      />
    </svg>
  );
}

/**
 * The official Kubernetes helm, in the Kubernetes trademark blue #326CE5: a
 * third-party mark in its own colour, as the Azure and AWS marks are.
 *
 * This is the heavier of the two helm drawings the site carries, inked for a
 * box of 17px and up. The footer's cloud chip keeps its own finer one, drawn
 * for 14px, in `footer-marks.tsx`.
 */
export function KubernetesMark({ className }: CloudMarkProps): JSX.Element {
  return (
    <svg
      className={className}
      data-mark="kubernetes"
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
    >
      <path
        fill="#326CE5"
        d="M 24.00 2.00 L 41.20 10.28 L 45.45 28.90 L 33.55 43.82 L 14.45 43.82 L 2.55 28.90 L 6.80 10.28 Z"
      />
      <path
        fill="#FFFFFF"
        d="M 24.00 18.80 L 28.07 20.76 L 29.07 25.16 L 26.26 28.69 L 21.74 28.69 L 18.93 25.16 L 19.93 20.76 Z M 26.60 19.40 L 25.90 9.80 L 22.10 9.80 L 21.40 19.40 Z M 29.22 23.16 L 36.29 16.63 L 33.92 13.66 L 25.98 19.10 Z M 27.91 27.56 L 37.42 29.01 L 38.27 25.31 L 29.06 22.49 Z M 23.65 29.27 L 28.45 37.62 L 31.87 35.97 L 28.34 27.02 Z M 19.66 27.02 L 16.13 35.97 L 19.55 37.62 L 24.35 29.27 Z M 18.94 22.49 L 9.73 25.31 L 10.58 29.01 L 20.09 27.56 Z M 22.02 19.10 L 14.08 13.66 L 11.71 16.63 L 18.78 23.16 Z M 24.00 4.50 L 26.42 5.67 L 27.02 8.29 L 25.35 10.39 L 22.65 10.39 L 20.98 8.29 L 21.58 5.67 Z M 36.82 10.67 L 39.25 11.84 L 39.84 14.46 L 38.17 16.57 L 35.48 16.57 L 33.80 14.46 L 34.40 11.84 Z M 39.99 24.55 L 42.41 25.72 L 43.01 28.34 L 41.33 30.44 L 38.64 30.44 L 36.97 28.34 L 37.57 25.72 Z M 31.12 35.68 L 33.54 36.84 L 34.14 39.47 L 32.46 41.57 L 29.77 41.57 L 28.09 39.47 L 28.69 36.84 Z M 16.88 35.68 L 19.31 36.84 L 19.91 39.47 L 18.23 41.57 L 15.54 41.57 L 13.86 39.47 L 14.46 36.84 Z M 8.01 24.55 L 10.43 25.72 L 11.03 28.34 L 9.36 30.44 L 6.67 30.44 L 4.99 28.34 L 5.59 25.72 Z M 11.18 10.67 L 13.60 11.84 L 14.20 14.46 L 12.52 16.57 L 9.83 16.57 L 8.16 14.46 L 8.75 11.84 Z"
      />
    </svg>
  );
}

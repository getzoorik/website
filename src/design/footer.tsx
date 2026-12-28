import type { JSX } from "react";

import { footerSocialLinks } from "@/content/footer";

import { classes } from "./classes";
import { footerColumns, footerPlaces } from "./links";
import { AwsMark, footerMarks, LogoOnDark, MicrosoftMark } from "./marks";

const marks = { ...footerMarks, aws: <AwsMark />, microsoft: <MicrosoftMark /> };

/** The footer: where Zoorik is, everything the site holds, and the company's line. */
export function Footer({ current }: { current: string }): JSX.Element {
  const newTab = <span className="sr"> (opens in a new tab)</span>;
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <a className="foot-logo" href="/" aria-label="Zoorik, home">
              <LogoOnDark />
            </a>
            <p className="foot-say">
              Zoorik is one autonomous platform for AKS and EKS. It keeps your cluster secure and
              reduces its&nbsp;cost.
            </p>
            {footerPlaces.map(({ title, links }) => (
              <div className="foot-at" key={title}>
                <p>{title}</p>
                {links.map(({ name, href, mark, wide }) => (
                  <a
                    key={name}
                    className={wide ? "wide" : undefined}
                    href={href}
                    target="_blank"
                    rel="noopener"
                  >
                    {marks[mark]}
                    <span>{name}</span>
                    {newTab}
                  </a>
                ))}
              </div>
            ))}
            <div className="foot-social">
              {footerSocialLinks.map(({ platform, href, label }) => (
                <a
                  key={platform}
                  href={href}
                  target="_blank"
                  rel="noopener"
                  aria-label={`${label} (opens in a new tab)`}
                >
                  {marks[platform]}
                </a>
              ))}
            </div>
          </div>
          {footerColumns.map((lists, i) => (
            <div
              className={classes("foot-col", i === footerColumns.length - 1 && "foot-co")}
              key={lists[0].title}
            >
              {lists.map(({ title, links }) => (
                <nav aria-label={title} key={title}>
                  <p className="foot-h">{title}</p>
                  {links.map(({ name, href }) =>
                    /^https?:/.test(href) ? (
                      <a key={name} href={href} target="_blank" rel="noopener">
                        {name}
                        {newTab}
                        <svg
                          className="ext"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="square"
                          aria-hidden="true"
                          focusable="false"
                        >
                          <path d="M7 17 17 7M8 7h9v9" />
                        </svg>
                      </a>
                    ) : (
                      <a
                        key={name}
                        href={href}
                        aria-current={href === current ? "page" : undefined}
                      >
                        {name}
                      </a>
                    ),
                  )}
                </nav>
              ))}
            </div>
          ))}
        </div>
        <div className="foot-bar">
          <p>Zoorik Private Limited · Bangalore, India</p>
          <p>© 2026 Zoorik™</p>
        </div>
      </div>
    </footer>
  );
}

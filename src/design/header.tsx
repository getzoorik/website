import type { JSX } from "react";

import { calendarUrl, routes } from "@/config/site";

import { Icon } from "./icons";
import { assessment, menus, type Link, type Menu } from "./links";
import { Logo } from "./marks";

/** A link of a menu. The page the reader is on is marked. */
function MenuLink({ link, current }: { link: Link; current: string }): JSX.Element {
  const outside = /^https?:/.test(link.href);
  return (
    <a
      href={link.href}
      aria-current={link.href === current ? "page" : undefined}
      target={outside ? "_blank" : undefined}
      rel={outside ? "noopener" : undefined}
    >
      {link.name}
    </a>
  );
}

/** The drawer's lists: the menu's first link leads its first list, and no address stands twice. */
function drawerLists({ first, columns }: Menu): { title: string; links: Link[] }[] {
  const seen = new Set<string>();
  return columns.map(({ title, links }, i) => ({
    title,
    links: [...(i === 0 ? [first] : []), ...links].filter(
      ({ href }) => !seen.has(href) && seen.add(href),
    ),
  }));
}

/** The bar with its menus, and the drawer that takes their place on a narrow screen. */
export function Header({ current }: { current: string }): JSX.Element {
  const here = (href: string) => (href === current ? "page" : undefined);
  return (
    <header className="bar">
      <div className="wrap bar-in">
        <a className="bar-logo" href="/" aria-label="Zoorik, home">
          <Logo />
        </a>
        <nav className="nav" aria-label="Main">
          {menus.map(({ name, say, first, columns }) => (
            <div className="nav-i" key={name}>
              <button
                type="button"
                aria-expanded="false"
                aria-controls={`menu-${name.toLowerCase()}`}
              >
                {name}
                <Icon name="caret" />
              </button>
              <div className="sheet" id={`menu-${name.toLowerCase()}`}>
                <div className="wrap sheet-in">
                  <div className="sheet-say" data-pic={`/design/menus/${name.toLowerCase()}.jpg`}>
                    <p>{say}</p>
                    <a className="more" href={first.href} aria-current={here(first.href)}>
                      {first.name}
                    </a>
                  </div>
                  <div className="sheet-cols">
                    {columns.map(({ title, links }) => (
                      <div key={title}>
                        <p>{title}</p>
                        {links.map((link) => (
                          <MenuLink key={link.name} link={link} current={current} />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
          <a className="nav-a" href={assessment.href} aria-current={here(assessment.href)}>
            {assessment.name}
          </a>
        </nav>
        <a className="nav-a bar-login" href={routes.login}>
          Login
        </a>
        <a className="btn bar-demo" href={calendarUrl} target="_blank" rel="noopener">
          Book a demo
        </a>
        <button className="bar-menu" type="button" aria-expanded="false" aria-controls="drawer">
          <span className="sr">Menu</span>
          <i />
          <i />
        </button>
      </div>
      <div className="drawer" id="drawer" hidden>
        <nav aria-label="Menu">
          {menus.map((menu) => (
            <details name="drawer" key={menu.name}>
              <summary>
                {menu.name}
                <Icon name="caret" />
              </summary>
              {drawerLists(menu).flatMap(({ title, links }) => [
                <p key={title}>{title}</p>,
                ...links.map((link) => (
                  <MenuLink key={`${title} ${link.name}`} link={link} current={current} />
                )),
              ])}
            </details>
          ))}
          <a className="drawer-a" href={assessment.href} aria-current={here(assessment.href)}>
            {assessment.name}
          </a>
          <a className="drawer-a" href={routes.login}>
            Login
          </a>
        </nav>
      </div>
    </header>
  );
}

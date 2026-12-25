import {
  Children,
  Fragment,
  isValidElement,
  type CSSProperties,
  type JSX,
  type ReactElement,
  type ReactNode,
} from "react";

import { calendarUrl, routes, support } from "@/config/site";
import { printedDay } from "@/lib/content-date";

import { classes } from "./classes";
import { GroundPreload } from "./ground-preload";
import { Badge, Icon, type IconName, type Shade } from "./icons";
import { AwsMark, MicrosoftMark } from "./marks";
import { filmFiles, stores, worksWith } from "./links";
import { changed, designPage, type DesignPath } from "./pages";

/**
 * The pieces every page is made of. A page opens with `Top` (a heading, one line and one object on the peach and
 * light blue ground), goes on with `Side` and `Part` sections, and ends with `Close` when it sells or with
 * `HelpLine` when it is read. White cards stand only on the coloured ground, never on white.
 */

/** Custom properties in a style attribute. */
export const vars = (values: Record<string, string | number>): CSSProperties =>
  values as CSSProperties;

/** A text with markup in it, where a list of texts is data. */
export const rich = (text: ReactElement): ReactNode => text;

/** A text that brings its own paragraphs or lists. */
export function Blocks({ children }: { children: ReactNode }): JSX.Element {
  return <>{children}</>;
}

/** Links that leave the site open in their own tab. */
const away = (href: string): { target?: string; rel?: string } =>
  /^https?:/.test(href) ? { target: "_blank", rel: "noopener" } : {};

/** The last short word of a long sentence stays with the one before it. */
const tidy = (text: ReactNode): ReactNode =>
  typeof text === "string" ? text.replace(/^(.{30,}) (\S{1,14})$/, "$1\u00a0$2") : text;

/** One paragraph, unless the text brings its own. */
export function P({ children }: { children?: ReactNode }): ReactNode {
  if (!children) return null;
  return isValidElement(children) && children.type === Blocks ? children : <p>{tidy(children)}</p>;
}

/* ── words and links ── */

export function Button({
  href,
  kind,
  download,
  children,
}: {
  href: string;
  download?: boolean;
  /** Orange when left out: one in a place. `line` is white with a line, `white` stands on blue or charcoal. */
  kind?: "line" | "white";
  children: ReactNode;
}): JSX.Element {
  return (
    <a
      className={classes("btn", kind && `btn-${kind}`)}
      href={href}
      download={download}
      {...away(href)}
    >
      {children}
    </a>
  );
}

export function Buttons({ children }: { children: ReactNode }): JSX.Element {
  return <p className="btns">{children}</p>;
}

/** A link that stands alone: words with a line under them. */
export function More({ href, children }: { href: string; children: ReactNode }): JSX.Element {
  return (
    <a className="more" href={href} {...away(href)}>
      {children}
    </a>
  );
}

export function Links({ children }: { children: ReactNode }): JSX.Element {
  return <p className="links">{children}</p>;
}

/* ── sections ── */

interface Heading {
  id: string;
  title: ReactNode;
  line?: ReactNode;
  more?: ReactNode;
  children?: ReactNode;
}

/** The first screen. `read` is lower and starts at the left; `dark` is for security only. */
export function Top({
  title,
  line,
  kind,
  buttons,
  nav,
  children,
}: {
  title: ReactNode;
  line?: ReactNode;
  kind?: "read" | "dark";
  buttons?: ReactNode;
  nav?: ReactNode;
  children?: ReactNode;
}): JSX.Element {
  return (
    <section className={classes("top", kind)}>
      {kind === "dark" ? (
        <div className="glow" aria-hidden="true" />
      ) : (
        <>
          <GroundPreload />
          <div className="air" aria-hidden="true">
            <i />
            <i />
          </div>
        </>
      )}
      <div className="wrap">
        <h1>{title}</h1>
        {line ? <p className="lead">{tidy(line)}</p> : null}
        {buttons}
        {nav}
        {children ? <div className="thing">{children}</div> : null}
      </div>
    </section>
  );
}

/** Who wrote an article, the day it was published and the day it last changed, both from the list of pages. */
export function Byline({
  path,
  name,
  href,
  role,
}: {
  path: DesignPath;
  name: string;
  href: string;
  role: string;
}): JSX.Element {
  const { article, updated } = designPage(path);
  return (
    <p className="byline">
      By{" "}
      <a href={href} {...away(href)}>
        {name}
      </a>
      , {role}, {article ? printedDay(article.published) : null}, updated{" "}
      {printedDay(updated ?? changed)}
    </p>
  );
}

/** A section over all twelve columns. */
export function Part({
  id,
  title,
  line,
  more,
  kind,
  children,
}: Heading & { kind?: "pale" | "dark" | "day" }): JSX.Element {
  return (
    <section className={classes("part", kind)} id={id}>
      <div className="wrap">
        <div className="head">
          <h2>{title}</h2>
          <P>{line}</P>
          {more ? <Links>{more}</Links> : null}
        </div>
        {children}
      </div>
    </section>
  );
}

/** A section with its heading in four columns and its content in eight. `group`: a filter may empty and hide it. */
export function Side({
  id,
  title,
  line,
  more,
  group,
  children,
}: Heading & { group?: boolean }): JSX.Element {
  return (
    <section className="side" id={id} data-group={group ? "" : undefined}>
      <div className="wrap">
        <div className="side-head">
          <h2>{title}</h2>
          <P>{line}</P>
          {more ? <Links>{more}</Links> : null}
        </div>
        <div className="side-body">{children}</div>
      </div>
    </section>
  );
}

/** The two stores, each by its own mark. */
export function Stores({ lead, className }: { lead: string; className?: string }): JSX.Element {
  return (
    <p className={classes(className, "stores")}>
      {lead}{" "}
      <span>
        from{" "}
        <a href={stores.microsoft} {...away(stores.microsoft)}>
          <MicrosoftMark />
          Microsoft Azure
        </a>{" "}
        or{" "}
        <a href={stores.aws} {...away(stores.aws)}>
          <AwsMark />
          AWS
        </a>
      </span>
    </p>
  );
}

/** The last question of every page that sells. */
export function Close(): JSX.Element {
  return (
    <section className="close">
      <div className="wrap">
        <h2>Is your Kubernetes cluster secure and&nbsp;optimized?</h2>
        <p className="lead">
          Sign in with Microsoft or Google, connect your cluster with one command, and see your
          security risks and possible&nbsp;savings.
        </p>
        <p className="btns">
          <Button href={routes.signup}>Sign up for free</Button>
          <Button href={calendarUrl} kind="line">
            Book a demo
          </Button>
        </p>
        <Stores lead="Or install it directly as a Kubernetes extension" />
      </div>
    </section>
  );
}

/** The quiet end of a page that is read. */
export function HelpLine({ title = "Still have a question?" }: { title?: string }): JSX.Element {
  return (
    <section className="ask">
      <div className="wrap">
        <h2>{title}</h2>
        <p className="btns">
          <Button href={calendarUrl}>Book a demo</Button>
          <Button href={support.center} kind="line">
            Open support
          </Button>
        </p>
      </div>
    </section>
  );
}

/** The band with everything Zoorik works with. */
export function WorksWith(): JSX.Element {
  return (
    <section className="works">
      <div className="wrap works-in">
        <h2>Works with</h2>
        <ul>
          {worksWith.map(({ name, href }) => (
            <li key={href}>
              <a href={href}>{name}</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ── cards, on the coloured ground only ── */

export function Card({
  title,
  icon,
  shade,
  text,
  href,
  foot,
  picture,
  className = "",
  tag: Tag = "h2",
  children,
}: {
  title: ReactNode;
  icon?: IconName;
  shade?: Shade;
  text?: ReactNode;
  /** The whole card is the link. */
  href?: string;
  foot?: ReactNode;
  /** What stands above the title, from edge to edge. */
  picture?: ReactNode;
  className?: string;
  tag?: "h2" | "h3";
  children?: ReactNode;
}): JSX.Element {
  return (
    <div className={classes("card", href && "is-link", className)}>
      {picture}
      {icon ? <Badge icon={icon} shade={shade} /> : null}
      <Tag>
        {href ? (
          <a href={href} {...away(href)}>
            {title}
          </a>
        ) : (
          title
        )}
      </Tag>
      <P>{text}</P>
      {children}
      {foot ? <div className="card-foot">{foot}</div> : null}
    </div>
  );
}

export function Cards({ n, children }: { n: number; children: ReactNode }): JSX.Element {
  return (
    <div className="deck" style={vars({ "--n": n })}>
      {children}
    </div>
  );
}

/** One large white card for the object of a page. */
export function Sheet({
  narrow,
  children,
}: {
  narrow?: boolean;
  children: ReactNode;
}): JSX.Element {
  return <div className={classes("card sheet-card", narrow && "is-narrow")}>{children}</div>;
}

/* ── lists ── */

export function Ticks({ items }: { items: readonly ReactNode[] }): JSX.Element {
  return (
    <ul className="ticks">
      {items.map((item, i) => (
        <li key={i}>
          <Icon name="check" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Short points with a blue line icon. */
export function Cells({
  items,
  n = 3,
}: {
  items: readonly { icon: IconName; title: ReactNode; text: ReactNode }[];
  n?: number;
}): JSX.Element {
  return (
    <ul className="cells" style={n === 3 ? undefined : vars({ "--n": n })}>
      {items.map(({ icon, title, text }, i) => (
        <li key={i}>
          <Icon name={icon} />
          <h3>{title}</h3>
          <P>{text}</P>
        </li>
      ))}
    </ul>
  );
}

export interface Row {
  title: ReactNode;
  text?: ReactNode;
  href: string;
  /** A date or a short label in its own column. */
  left?: ReactNode;
  /** What a `Tabs` filter knows it by. */
  group?: string;
  /** Its last day, as an ISO day: what is over leaves the list (`scripts/events.js`). */
  until?: string;
}

/** Links divided by thin lines. */
export function Rows({ items }: { items: readonly Row[] }): JSX.Element {
  return (
    <ul className="lines">
      {items.map(({ title, text, href, left, group, until }, i) => (
        <li key={i} data-in={group} data-until={until}>
          <a
            className={classes("line", left !== undefined && "has-left")}
            href={href}
            {...away(href)}
          >
            {left === undefined ? null : <span className="line-left">{left}</span>}
            <span className="line-say">
              <b>{title}</b>
              {text ? <span>{text}</span> : null}
            </span>
            <Icon name={/^(https?|mailto):/.test(href) ? "ext" : "arrow"} className="line-go" />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Names and values, divided by thin lines. */
export function Facts({
  items,
  className,
}: {
  items: readonly { name: ReactNode; value: ReactNode }[];
  className?: string;
}): JSX.Element {
  return (
    <dl className={classes("facts", className)}>
      {items.map(({ name, value }, i) => (
        <div key={i}>
          <dt>{name}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * A table without boxes. On a phone each row stands as a block that names its columns; with `wide`, its smallest width
 * in pixels, it scrolls inside its own frame instead.
 */
export function Table({
  head,
  labels = head as readonly string[],
  rows,
  wide,
  widths,
}: {
  head: readonly ReactNode[];
  labels?: readonly string[];
  rows: readonly (readonly ReactNode[])[];
  wide?: number;
  widths?: readonly number[];
}): JSX.Element {
  const table = (
    <table
      className={classes("table", !!wide && "is-wide")}
      style={wide ? { minWidth: `${wide}px` } : undefined}
    >
      {widths ? (
        <colgroup>
          {widths.map((width, i) => (
            <col key={i} style={{ width: `${width}%` }} />
          ))}
        </colgroup>
      ) : null}
      <thead>
        <tr>
          {head.map((name, i) => (
            <th key={i} scope="col">
              {name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, ...cells], i) => (
          <tr key={i}>
            <th scope="row">{name}</th>
            {cells.map((cell, k) => (
              <td key={k} data-th={labels[k + 1] ?? ""}>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
  return wide ? (
    <div className="table-roll" tabIndex={0} role="region" aria-label="Table">
      {table}
    </div>
  ) : (
    table
  );
}

/** Questions that open. The id is the address of the answer. */
export function Questions({
  items,
  openFirst,
}: {
  items: readonly { id: string; question: ReactNode; answer: ReactNode }[];
  openFirst?: boolean;
}): JSX.Element {
  return (
    <div className="qa">
      {items.map(({ id, question, answer }, i) => (
        <details key={id} id={id} open={openFirst && i === 0}>
          <summary>
            <h3>{question}</h3>
            <Icon name="caret" />
          </summary>
          <div className="qa-say">
            <P>{answer}</P>
          </div>
        </details>
      ))}
    </div>
  );
}

type Step = { title: ReactNode; text: ReactNode };

/** What happens one after the other, along a thin blue line. */
export function Flow({ items }: { items: readonly Step[] }): JSX.Element {
  return (
    <ol className="flow" style={vars({ "--n": items.length })}>
      {items.map(({ title, text }, i) => (
        <li key={i}>
          <h3>{title}</h3>
          <P>{text}</P>
        </li>
      ))}
    </ol>
  );
}

/** The same downwards, for longer texts. */
export function Steps({ items }: { items: readonly Step[] }): JSX.Element {
  return (
    <ol className="stair">
      {items.map(({ title, text }, i) => (
        <li key={i}>
          <h3>{title}</h3>
          <P>{text}</P>
        </li>
      ))}
    </ol>
  );
}

const slug = (name: string): string =>
  name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** Names that filter what follows; the first one shows everything. */
export function Tabs({ label, names }: { label: string; names: readonly string[] }): JSX.Element {
  return (
    <div className="names" role="group" aria-label={label}>
      {names.map((name, i) => (
        <button
          key={name}
          type="button"
          aria-pressed={i === 0}
          data-pick={i === 0 ? "" : slug(name)}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

/** The pages of one family, under the heading. */
export function Siblings({
  items,
  on,
}: {
  items: readonly { name: string; href: string }[];
  on: string;
}): JSX.Element {
  return (
    <nav className="names" aria-label="In this group">
      {items.map(({ name, href }) => (
        <a key={href} href={href} aria-current={name === on ? "page" : undefined}>
          {name}
        </a>
      ))}
    </nav>
  );
}

export function Note({ text, children }: { text?: ReactNode; children?: ReactNode }): JSX.Element {
  return (
    <div className="note">
      <P>{text ?? children}</P>
    </div>
  );
}

/* ── commands ── */

/** The words of a line, each kept whole: on a phone it breaks between two of them, or after a slash. */
const wholeWords = (line: string): ReactNode =>
  line.split(/(\s+)/).map((word, i) =>
    /\S/.test(word)
      ? word.split(/(?<=\/)(?=[a-z])/).map((piece, j) => (
          <Fragment key={`${i} ${j}`}>
            {j > 0 ? <wbr /> : null}
            <span className="whole">{piece}</span>
          </Fragment>
        ))
      : word,
  );

/** A command or a file. A line that starts with `$ ` gets a quiet $, which is not copied. */
export function Code({
  text,
  output,
  name = "Terminal",
  copy = true,
  whole,
}: {
  text: string;
  /** What the command answers. It is not copied. */
  output?: string;
  name?: string;
  copy?: boolean;
  /** Its words are never broken (`wholeWords`). */
  whole?: boolean;
}): JSX.Element {
  const lines = text.split("\n");
  const words = (line: string) => (whole ? wholeWords(line) : line);
  return (
    <div className="code">
      <p>
        <span>{name}</span>
        {copy ? (
          <button type="button" className="copy">
            <Icon name="copy" />
            <span>Copy</span>
          </button>
        ) : null}
        {copy ? <span className="sr" aria-live="polite" /> : null}
      </p>
      <pre>
        <code>
          {lines.map((line, i) => (
            <Fragment key={i}>
              {line.startsWith("$ ") ? (
                <>
                  <i aria-hidden="true">$ </i>
                  {words(line.slice(2))}
                </>
              ) : line.startsWith("#") ? (
                <em>{line}</em>
              ) : (
                words(line)
              )}
              {i < lines.length - 1 ? "\n" : null}
            </Fragment>
          ))}
          {output ? <i>{`\n\n${output}`}</i> : null}
        </code>
      </pre>
    </div>
  );
}

/** One command for each system behind a small switch; the reader's own stands first once the page runs. */
export function Systems(commands: { mac: string; linux: string; windows: string }): JSX.Element {
  const systems = [
    { os: "mac", name: "macOS" },
    { os: "linux", name: "Linux" },
    { os: "windows", name: "Windows" },
  ] as const;
  return (
    <div className="systems">
      <div className="pick" role="tablist" aria-label="Your system">
        {systems.map(({ os, name }, i) => (
          <button
            key={os}
            type="button"
            role="tab"
            aria-selected={i === 0}
            data-os={os}
            tabIndex={i === 0 ? undefined : -1}
          >
            {name}
          </button>
        ))}
      </div>
      {systems.map(({ os, name }, i) => (
        <div key={os} role="tabpanel" data-os={os} aria-label={name} hidden={i > 0}>
          <Code text={commands[os]} />
        </div>
      ))}
    </div>
  );
}

/* ── pictures ── */

/** The picture as it stands at the end of each step, drawn for a reader without scripting. */
const DRAWN = [
  "monitoring",
  "workloads",
  "nodes",
  "scanning",
  "patching",
  "risks",
  "threats",
] as const;

/**
 * The home page's picture of a cluster, playing once when it comes into view. `cost`: 0 nothing measured, 1 used and
 * not used, 2 only what is used, 3 three nodes left. `security`: 3 nothing checked, 4 flaws found, 5 patched,
 * 6 hardened, 7 an attacked app replaced.
 */
export function Live({
  kind,
  start,
  end,
  say,
}: {
  kind: "cost" | "security";
  start: number;
  end: number;
  say: string;
}): JSX.Element {
  return (
    <div
      className={classes("pic is-live", kind === "security" && "is-dark")}
      data-live={kind}
      data-start={start}
      data-end={end}
      role="img"
      aria-label={say}
    >
      <canvas />
      <noscript>
        <img src={`/design/drawn/${DRAWN[end - 1]}.jpg`} alt="" loading="lazy" />
      </noscript>
    </div>
  );
}

/** A badge, a title and a text beside a picture. */
export function Words({
  icon,
  title,
  text,
  link,
}: {
  icon?: IconName;
  title: ReactNode;
  text: ReactNode;
  link?: ReactNode;
}): JSX.Element {
  return (
    <div className="words">
      {icon ? <Badge icon={icon} shade="warm" /> : null}
      <h3>{title}</h3>
      <P>{text}</P>
      {link}
    </div>
  );
}

/** A picture in eight columns and `Words` in four; the first one stands at the left. */
export function Beside({ children }: { children: ReactNode }): JSX.Element {
  return <div className="beside">{children}</div>;
}

/** Figures to scale: the longest fills the width, `used` is the blue part of it. */
export function Bars({
  items,
}: {
  items: readonly { figure: string; line: ReactNode; value: number; used?: number }[];
}): JSX.Element {
  const most = Math.max(...items.map(({ value }) => value));
  return (
    <div className="bars">
      {items.map(({ figure, line, value, used = value }) => (
        <div key={figure}>
          <b>{figure}</b>
          <span>{line}</span>
          <i
            style={vars({
              "--v": (value / most).toFixed(4),
              "--u": (used / value).toFixed(4),
            })}
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  );
}

/** The film with its cover and its play button. */
export function Film({ lazy }: { lazy?: boolean }): JSX.Element {
  return (
    <div className="screen" data-film="waiting">
      <video
        playsInline
        controls
        preload="none"
        width={1920}
        height={1080}
        aria-label="The Zoorik film, two minutes"
      >
        <source
          media="(min-width:1000px) and (min-resolution:1.3dppx),(min-width:2000px)"
          src={filmFiles.large}
          type="video/mp4"
        />
        <source src={filmFiles.small} type="video/mp4" />
      </video>
      <img
        src="/design/film/cover.jpg"
        srcSet="/design/film/cover-small.jpg 1280w, /design/film/cover.jpg 2560w, /design/film/cover-large.jpg 3840w"
        sizes="(min-width: 1600px) 1440px, 92vw"
        width={2560}
        height={1440}
        alt=""
        loading={lazy ? "lazy" : undefined}
        decoding="async"
      />
      <button className="screen-play" type="button">
        <span className="sr">Play the film</span>
        <i aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M7 4v16l13-8z" />
          </svg>
        </i>
      </button>
      <div className="screen-else">
        <p>The film did not load here.</p>
        <Button href={filmFiles.youtube} kind="white">
          Watch it on YouTube
        </Button>
      </div>
    </div>
  );
}

/** Articles, each on its own drawing. */
export function Glass({
  items,
}: {
  items: readonly {
    picture: "falling" | "rings" | "crossing";
    title: ReactNode;
    text: ReactNode;
    href: string;
  }[];
}): JSX.Element {
  return (
    <ul className="reads">
      {items.map(({ picture, title, text, href }) => (
        <li key={href}>
          <a href={href}>
            <img
              src={`/design/learn/${picture}-glass.jpg`}
              width={928}
              height={1080}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <h3>{title}</h3>
            <P>{text}</P>
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ── a page that is read ── */

interface SectionProps {
  id: string;
  title: ReactNode;
  children?: ReactNode;
}

/** One section of a `Doc`. */
export function Section({ id, title, children }: SectionProps): JSX.Element {
  return (
    <section id={id}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

/** A long text beside the list of its sections. */
export function Doc({
  intro,
  children,
}: {
  /** What stands before the first section. */
  intro?: ReactNode;
  children: ReactNode;
}): JSX.Element {
  const sections = Children.toArray(children).filter(
    (child): child is ReactElement<SectionProps> => isValidElement(child) && child.type === Section,
  );
  return (
    <div className="wrap doc">
      <nav className="toc" aria-label="On this page">
        <details open>
          <summary>
            On this page
            <Icon name="caret" />
          </summary>
          <ol>
            {sections.map(({ props: { id, title } }) => (
              <li key={id}>
                <a href={`#${id}`}>{title}</a>
              </li>
            ))}
          </ol>
        </details>
      </nav>
      <div className="text">
        {intro ? <section>{intro}</section> : null}
        {children}
      </div>
    </div>
  );
}

/** A drawing in a text, with one line under it. */
export function Figure({
  caption,
  children,
}: {
  caption?: ReactNode;
  children: ReactNode;
}): JSX.Element {
  return (
    <figure className="fig">
      {children}
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

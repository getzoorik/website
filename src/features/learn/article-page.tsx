import { Fragment, type ReactNode } from "react";

import { Arrow } from "@/components/primitives/arrow";
import { ExternalArrow } from "@/components/primitives/external-arrow";
import { NewTabHint } from "@/components/primitives/new-tab-hint";
import { routes } from "@/config/site";
import type { Author } from "@/content/authors";
import {
  articleWords,
  learnTopics,
  relatedTitle,
  type Article,
  type ArticleBlock,
  type ArticleColumn,
  type ArticleHelp,
  type ArticleItem,
  type ArticleSource,
  type ArticleText,
  type LearnFigure,
  type LearnSvgFigure,
} from "@/content/learn/article";
import {
  articleAuthor,
  articleRoute,
  isLiveHref,
  listedArticles,
  titleLink,
} from "@/content/learn/published";
import { products } from "@/content/products";
import { DocRows } from "@/features/doc-rows/doc-rows";
import { DocumentPage } from "@/features/documents/document-page";
import { LinkTile } from "@/features/documents/link-tile";
import { codeBreaks } from "@/features/documents/prose";
import { named } from "@/features/legal/named";
import { ArticleFigure, ArticleStrip } from "@/features/learn/article-figures";
import { ArticleWell } from "@/features/learn/article-well";
import { printedDay } from "@/lib/content-date";
import { isOffSite, offSiteProps } from "@/lib/links";

/**
 * One Learn article: the utility hero, the article frame, then the Related row
 * and the closing row for the article's product.
 *
 * The frame is /security's (`DocRows`, `frame="article"`):
 * each section's name in the left column beside its text, the text open, the
 * names as chips on a phone, and no "On this page" list. Over the sections, the
 * byline ("Published 9 October 2026 · Published by Zoorik", with the author
 * between the two where the article has one), the short answer and the strip
 * where there is one; under them, "How Coral helps" (or Amoeba) and the
 * sources, each a new tab.
 *
 * An essay has no short answer, help box or sources: its opening stands under
 * the byline (`lead`), and it carries pictures, a quote and lines in italics.
 * Each part is drawn only where an article has it.
 *
 * A guide's sections hold paragraphs, parts (h3), lists (a numbered one may
 * start past 1, and an item may hold a paragraph or a code well), tables, code
 * wells (`ArticleWell`, the only other script), callouts, and its own diagrams
 * and drawn figures, each from its module as its file draws it. Its cover, where
 * it has one, stands under the byline. The cloud cost pillar's last
 * section lists every other article under its topic, read from the index.
 *
 * A link to another article is drawn only once that article is published: until
 * then its words stand as plain text (`isLiveHref`), and a Related tile shows its
 * own words with no link (`titleLink`).
 *
 * A server component: an article is prerendered whole. Its only script is the
 * chips' (which section is being read, on a phone).
 */

/**
 * How an article's text is set: its slug (for what it lists), and whether its inline code takes the guides' breaks.
 * A glossary term's page sets its text the same way (`GlossaryPage`), with the blocks, text, sources and Related row
 * drawn here.
 */
export interface Setting {
  readonly slug: string;
  readonly breaks: boolean;
}

/**
 * Inline code: as written, breaking wherever it must (the sheet's `overflow-wrap:anywhere`), or, for an article set
 * with `breakCode`, only after a dot or a slash and never inside a short hyphenated name.
 */
function Code({ code, breaks }: { readonly code: string; readonly breaks: boolean }) {
  return <code>{breaks ? codeBreaks(code) : code}</code>;
}

/** A link's words: plain, or one piece of inline code. */
function LinkWords({
  words,
  breaks,
}: {
  readonly words: string | { readonly code: string };
  readonly breaks: boolean;
}): ReactNode {
  return typeof words === "string" ? named(words) : <Code code={words.code} breaks={breaks} />;
}

/** A run of text: its product names kept out of translation, its links in the prose's own link style, a link to
 *  another site a new tab with its arrow. */
export function Text({
  text,
  breaks,
}: {
  readonly text: ArticleText;
  readonly breaks: boolean;
}): ReactNode {
  if (typeof text === "string") return named(text);
  return text.map((piece, index) => {
    if (typeof piece === "string") return <Fragment key={index}>{named(piece)}</Fragment>;
    if ("b" in piece)
      return (
        <b key={index}>
          {typeof piece.b === "string" ? named(piece.b) : <Text text={piece.b} breaks={breaks} />}
        </b>
      );
    if ("a" in piece) {
      if (isOffSite(piece.href))
        return (
          <a href={piece.href} key={index} {...offSiteProps(piece.href)}>
            <LinkWords words={piece.a} breaks={breaks} />
            <ExternalArrow />
            <NewTabHint href={piece.href} />
          </a>
        );
      return isLiveHref(piece.href) ? (
        <a href={piece.href} key={index}>
          <LinkWords words={piece.a} breaks={breaks} />
        </a>
      ) : (
        <LinkWords words={piece.a} breaks={breaks} key={index} />
      );
    }
    return <Code code={piece.code} breaks={breaks} key={index} />;
  });
}

/** A run of text as plain words: a table cell's label on a phone. */
function plainText(text: ArticleText): string {
  if (typeof text === "string") return text;
  return text
    .map((piece) => {
      if (typeof piece === "string") return piece;
      if ("b" in piece) return plainText(piece.b);
      if ("code" in piece) return piece.code;
      return typeof piece.a === "string" ? piece.a : piece.a.code;
    })
    .join("");
}

/**
 * A table that stacks below 640px (the documents' table, `nw-tbl` as the new
 * pages mark theirs): each row a block, every cell but the first labelled with
 * its column. The table roles are in the markup, so it stays a table for a
 * screen reader at every width; each cell's text sits in one `<div>`, so a
 * product name in it does not take a grid cell of its own.
 */
function Table({
  columns,
  rows,
  breaks,
}: {
  readonly columns: readonly ArticleColumn[];
  readonly rows: readonly (readonly ArticleText[])[];
  readonly breaks: boolean;
}): React.JSX.Element {
  return (
    <table className="doc-tbl nw-tbl" role="table">
      <colgroup>
        {columns.map((column, index) => (
          <col key={index} style={{ width: column.width }} />
        ))}
      </colgroup>
      <thead role="rowgroup">
        <tr role="row">
          {columns.map((column, index) => (
            <th scope="col" role="columnheader" key={index}>
              <Text text={column.label} breaks={breaks} />
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((cells, row) => (
          <tr role="row" key={row}>
            {cells.map((cell, index) => (
              <td
                role="cell"
                data-label={columns[index] ? plainText(columns[index].label) : undefined}
                key={index}
              >
                <div>
                  <Text text={cell} breaks={breaks} />
                </div>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Whether a list item is words alone, with nothing under them. */
const wordsOnly = (item: ArticleItem): item is ArticleText =>
  typeof item === "string" || Array.isArray(item);

/** A list item: its words, then any paragraphs or code wells under them, with no paragraph around the words. */
function Item({ item, set }: { readonly item: ArticleItem; readonly set: Setting }) {
  if (wordsOnly(item))
    return (
      <li>
        <Text text={item} breaks={set.breaks} />
      </li>
    );
  return (
    <li>
      <Text text={item.text} breaks={set.breaks} />
      {item.blocks.map((block, index) => (
        <Block block={block} set={set} key={index} />
      ))}
    </li>
  );
}

/** A diagram as its figure file draws it: its scoped style, then the figure. */
function Diagram({ figure }: { readonly figure: LearnFigure }): React.JSX.Element {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: figure.style }} />
      <figure
        className={figure.className}
        role="img"
        aria-label={figure.label}
        dangerouslySetInnerHTML={{ __html: figure.html }}
      />
    </>
  );
}

/**
 * A drawn figure: the SVG as written, in a box that scrolls sideways on a phone rather than shrink its words, then its
 * caption, where it has one.
 */
function SvgFigure({
  figure,
  breaks,
}: {
  readonly figure: LearnSvgFigure;
  readonly breaks: boolean;
}): React.JSX.Element {
  return (
    <figure className="ar-fig">
      <div className="ar-fig-s" dangerouslySetInnerHTML={{ __html: figure.markup }} />
      {figure.caption ? (
        <figcaption>
          <Text text={figure.caption} breaks={breaks} />
        </figcaption>
      ) : null}
    </figure>
  );
}

/** A heading's anchor: its words in lower case, joined by hyphens. */
const headingId = (heading: string): string =>
  (heading.toLowerCase().match(/[a-z0-9]+/g) ?? []).join("-");

/** Each subject's pillar: the article that opens it. */
const pillarSlugs: ReadonlySet<string> = new Set([
  "how-to-reduce-cloud-costs",
  "reduce-kubernetes-cost",
  "azure-disk-reservations",
]);

/**
 * Every published article but this one, under the heading of its topic, in the topics' order: a subject's pillar
 * first, then A–Z by h1. A heading with no article is left out.
 */
function EveryArticle({ slug }: { readonly slug: string }): React.JSX.Element {
  const listed = listedArticles.filter((article) => article.slug !== slug);
  return (
    <>
      {learnTopics.map((topic) => {
        const articles = listed
          .filter((article) => article.topic === topic)
          .sort(
            (a, b) =>
              Number(pillarSlugs.has(b.slug)) - Number(pillarSlugs.has(a.slug)) ||
              a.h1.localeCompare(b.h1, "en"),
          );
        if (articles.length === 0) return null;
        return (
          <Fragment key={topic}>
            <h3 id={headingId(topic)}>{topic}</h3>
            <ul>
              {articles.map((article) => (
                <li key={article.slug}>
                  <a href={articleRoute(article)}>{named(article.h1)}</a>
                </li>
              ))}
            </ul>
          </Fragment>
        );
      })}
    </>
  );
}

export function Block({
  block,
  set,
}: {
  readonly block: ArticleBlock;
  readonly set: Setting;
}): React.JSX.Element {
  switch (block.kind) {
    case "p":
      return (
        <p>
          <Text text={block.text} breaks={set.breaks} />
        </p>
      );
    case "ul":
      return (
        <ul>
          {block.items.map((item, index) => (
            <Item item={item} set={set} key={index} />
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol start={block.start}>
          {block.items.map((item, index) => (
            <Item item={item} set={set} key={index} />
          ))}
        </ol>
      );
    case "code":
      return <ArticleWell lang={block.lang} code={block.code} />;
    case "diagram":
      return <Diagram figure={block.figure} />;
    case "svg":
      return <SvgFigure figure={block.figure} breaks={set.breaks} />;
    case "callout":
      return (
        <aside className="doc-call ar-call">
          <p className="doc-call-t">{block.label}</p>
          <p>
            <Text text={block.text} breaks={set.breaks} />
          </p>
        </aside>
      );
    case "every":
      return <EveryArticle slug={set.slug} />;
    case "steps":
      return (
        <ol className="doc-steps" role="list">
          {block.items.map((item, index) => (
            <li key={index}>
              <div>
                <p>
                  <Text text={item} breaks={set.breaks} />
                </p>
              </div>
            </li>
          ))}
        </ol>
      );
    case "table":
      return <Table columns={block.columns} rows={block.rows} breaks={set.breaks} />;
    case "formula":
      return (
        <p className="ar-code">
          <code>{codeBreaks(block.code)}</code>
        </p>
      );
    case "h3":
      return <h3 id={block.id}>{named(block.title)}</h3>;
    case "figure":
      return <ArticleFigure figure={block.figure} />;
    case "image":
      return (
        <figure className="ar-img">
          {/* A plain <img>, as the hero's photograph: the files are the post's own, sized and
              encoded once in public/articles, and the sheet owns the box (`.ar-img img`). */}
          {/* eslint-disable-next-line @next/next/no-img-element -- see above */}
          <img
            src={block.src}
            srcSet={block.srcset}
            sizes={block.srcset ? "(max-width: 760px) 100vw, 720px" : undefined}
            alt={block.alt}
            width={block.width}
            height={block.height}
            loading="lazy"
            decoding="async"
          />
          <figcaption>{named(block.caption)}</figcaption>
        </figure>
      );
    case "quote":
      return (
        <blockquote className="doc-call ar-quote">
          <p>
            <Text text={block.text} breaks={set.breaks} />
          </p>
        </blockquote>
      );
    case "note":
      return (
        <p className="ar-note">
          <em>
            <Text text={block.text} breaks={set.breaks} />
          </em>
        </p>
      );
  }
}

/**
 * One source, a new tab. Its title's last word holds the arrow beside it at a
 * line end (`.nw-nb`); an address with no title may part anywhere.
 */
export function Source({ source }: { readonly source: ArticleSource }): React.JSX.Element {
  const text = source.title ?? source.url.replace(/^https:\/\//, "").replace(/\/$/, "");
  const space = text.lastIndexOf(" ");
  return (
    <>
      {source.publisher ? `${source.publisher}, ` : null}
      <a href={source.url} {...offSiteProps(source.url)}>
        {space < 0 ? (
          <>
            {text}
            <ExternalArrow />
          </>
        ) : (
          <>
            {text.slice(0, space + 1)}
            <span className="nw-nb">
              {text.slice(space + 1)}
              <ExternalArrow />
            </span>
          </>
        )}
        <NewTabHint href={source.url} />
      </a>
      {source.note ? named(source.note) : null}
    </>
  );
}

/** "Sources: " and each source, a new tab, set apart by semicolons and closed by a full stop. */
export function Sources({
  sources,
}: {
  readonly sources: readonly ArticleSource[];
}): React.JSX.Element {
  return (
    <p className="ar-src">
      {articleWords.sources}
      {sources.map((source, index) => (
        <Fragment key={source.url}>
          {index > 0 ? "; " : null}
          <Source source={source} />
        </Fragment>
      ))}
      .
    </p>
  );
}

/** The row under the frame that leads on to other pages: its heading, then its tiles three up (`LinkTile`). */
export function RelatedRow({
  title,
  children,
}: {
  readonly title: string;
  readonly children: ReactNode;
}): React.JSX.Element {
  return (
    <section className="sec ar-rel" id="related" aria-labelledby="related-h">
      <div className="wrap">
        <h2 id="related-h">{title}</h2>
        <div className="dt-grid">{children}</div>
      </div>
    </section>
  );
}

/**
 * " · By <name>, <role>": the name a new tab to their LinkedIn profile where they have one, its last word holding the
 * arrow beside it at a line end (`.nw-nb`), as a source's title does.
 */
function Byline({ author }: { readonly author: Author }): React.JSX.Element {
  const space = author.name.lastIndexOf(" ");
  return (
    <>
      {articleWords.author}
      {author.linkedin ? (
        <a href={author.linkedin} {...offSiteProps(author.linkedin)}>
          {author.name.slice(0, space + 1)}
          <span className="nw-nb">
            {author.name.slice(space + 1)}
            <ExternalArrow />
          </span>
          <NewTabHint href={author.linkedin} />
        </a>
      ) : (
        author.name
      )}
      , {named(author.role)}
    </>
  );
}

/**
 * The help box's links in one row, a space between each so the page's text does not run "CoralEstimate": in the box,
 * or at the end of the article's own product section.
 */
function HelpLinks({
  links,
  className,
}: {
  readonly links: ArticleHelp["links"];
  readonly className: string;
}): React.JSX.Element {
  return (
    <p className={className}>
      {links.map((link, index) => (
        <Fragment key={link.href}>
          {index > 0 ? " " : null}
          <a className="alink" href={link.href}>
            <span>{named(link.label)}</span>
            <Arrow />
          </a>
        </Fragment>
      ))}
    </p>
  );
}

export function ArticlePage({ article }: { readonly article: Article }): React.JSX.Element {
  const sources = article.sources ?? [];
  const author = articleAuthor(article);
  const set: Setting = { slug: article.slug, breaks: article.breakCode === true };
  /* The closing row leads to the help box's product, else the article's own; an article about both offers both. */
  const product =
    article.help?.product ?? (article.product === "both" ? undefined : article.product);
  /* An article that ends on its own product's section ("How Coral drains nodes") takes the help box's links at the
     end of that section and draws no box, which would repeat the section's pitch. */
  const helpNames = article.help?.product
    ? [products[article.help.product].name]
    : [products.coral.name, products.amoeba.name];
  const last = article.sections.at(-1);
  const helpInLast = Boolean(
    article.help && last && helpNames.some((name) => last.title.includes(name)),
  );
  const helpBox = article.help && !helpInLast ? article.help : undefined;

  return (
    <DocumentPage hero={{ title: named(article.h1), deck: named(article.deck) }} product={product}>
      <DocRows
        frame="article"
        top={
          <>
            <p className="doc-updated">
              {articleWords.published}
              {printedDay(article.published)}
              {article.updated !== article.published ? (
                <>
                  {articleWords.updated}
                  {printedDay(article.updated)}
                </>
              ) : null}
              {author ? <Byline author={author} /> : null}
              {/* A Zoorik author's role already names Zoorik: " · Published by Zoorik" only for a guest or no one. */}
              {author && !author.guest ? null : (
                <>
                  {articleWords.by}
                  <a href={routes.about}>{named("Zoorik")}</a>
                </>
              )}
            </p>
            {article.cover ? (
              <figure className="ar-cover">
                {/* A plain <img>: the cover is one drawn file in public/learn-covers, and the sheet owns the box
                    (`.ar-cover img`). Its alt is the draft's `cover_alt`; without one it is read as decoration. */}
                {/* eslint-disable-next-line @next/next/no-img-element -- see above */}
                <img
                  src={article.cover}
                  alt={article.coverAlt ?? ""}
                  width={1200}
                  height={630}
                  decoding="async"
                />
              </figure>
            ) : null}
            {article.short ? (
              <p className="ar-short">
                <b>{articleWords.short}</b> <Text text={article.short} breaks={set.breaks} />
              </p>
            ) : null}
            {article.strip ? <ArticleStrip steps={article.strip} /> : null}
            {article.lead?.map((block, index) => (
              <Block block={block} set={set} key={index} />
            ))}
          </>
        }
        groups={article.sections.map((section) => ({
          id: section.id,
          title: named(section.title),
          chip: named(section.title),
          body: [
            ...section.blocks.map((block, index) => <Block block={block} set={set} key={index} />),
            ...(helpInLast && article.help && section === last
              ? [<HelpLinks links={article.help.links} className="ar-help-a" key="help" />]
              : []),
          ],
        }))}
        foot={
          helpBox || sources.length > 0 ? (
            <>
              {helpBox ? (
                <aside className="doc-call doc-help">
                  <p className="doc-call-t">
                    {named(
                      helpBox.product
                        ? `How ${products[helpBox.product].name} helps`
                        : "How Coral and Amoeba help",
                    )}
                  </p>
                  <p>
                    <Text text={helpBox.text} breaks={set.breaks} />
                  </p>
                  <HelpLinks links={helpBox.links} className="doc-help-a" />
                </aside>
              ) : null}
              {sources.length > 0 ? <Sources sources={sources} /> : null}
            </>
          ) : undefined
        }
      />

      <RelatedRow title={article.relatedTitle ?? relatedTitle[article.topic]}>
        {article.related.map((tile) => {
          const link = titleLink({ text: tile.title, href: tile.href });
          return (
            <LinkTile
              key={tile.title}
              href={link.href}
              title={named(link.text)}
              line={named(tile.where)}
            />
          );
        })}
      </RelatedRow>
    </DocumentPage>
  );
}

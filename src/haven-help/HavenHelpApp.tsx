import { Fragment, useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, EnvelopeSimple, MagnifyingGlassPlus, ShieldCheck, X } from "@phosphor-icons/react";
import type { HavenHelpBlock, HavenHelpImage, HavenHelpLanguage, HavenHelpPageContent } from "./content";
import { keepTogether } from "../text";

type Localized = Record<HavenHelpLanguage, string>;

/** One product's help page: its content plus the few things that differ between products. */
export type HelpProduct = {
  content: Record<HavenHelpLanguage, HavenHelpPageContent>;
  /** English path of the page, with slashes on both ends. The Korean page is the same path under /ko. */
  path: string;
  /** Anchor of the product on the home page, for the "back" link. */
  overviewAnchor: string;
  icon: string;
  heroImage: Record<HavenHelpLanguage, { src: string; width: number; height: number; srcSet?: string; sizes?: string }>;
  mailSubject: Localized;
  /** Section that ends with the contact button. */
  contactSectionId: string;
  /** Where to get the product, shown as buttons in the hero. */
  links?: readonly { href: string; label: Localized }[];
};

const CONTACT_EMAIL = "contact@cellaxon.com";

function assertNever(value: never): never {
  throw new Error(`Unsupported Haven help block: ${JSON.stringify(value)}`);
}

// The dev server renders on the client, so the browser cannot scroll to a #section on first load by itself.
function scrollToInitialHash() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  if (id) document.getElementById(id)?.scrollIntoView({ behavior: "instant", block: "start" });
}

// Carries the reader's place over to the other language: the last section whose top has reached the
// area under the sticky header. Sections share their IDs across languages.
function currentSectionHash() {
  // A TOC jump leaves a section's top at the root scroll-padding plus its scroll-margin; read both from
  // CSS so this stays in step with the styles, and allow some slack for a little extra scrolling.
  const rootPadding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  // Keep an explicitly selected section even if focus or layout shifts the scroll position.
  const hash = window.location.hash;
  if (document.getElementById(hash.slice(1))?.classList.contains("help-section")) return hash;
  let current = "";
  for (const section of document.querySelectorAll<HTMLElement>(".help-section[id]")) {
    const landing = rootPadding + (parseFloat(getComputedStyle(section).scrollMarginTop) || 0);
    if (section.getBoundingClientRect().top <= landing + 40) current = `#${section.id}`;
  }
  return current;
}

type ZoomLabels = { zoomLabel: string; closeLabel: string };
type BlockLabels = ZoomLabels & { sendLabel?: string; copyLabel?: string; copiedLabel?: string };

function CopyButton({ text, name, labels }: { text: string; name: string; labels: BlockLabels }) {
  // Copying needs JavaScript, so the button is added after the page has started.
  const [ready, setReady] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => setReady(true), []);
  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);
  if (!ready) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Without permission to the clipboard the text can still be selected by hand.
    }
  };

  return (
    <>
      <button type="button" className="help-copy-button" onClick={copy} aria-label={`${labels.copyLabel}: ${name}`}>
        {copied ? <Check aria-hidden="true" weight="bold" /> : <Copy aria-hidden="true" weight="bold" />}
        {copied ? labels.copiedLabel : labels.copyLabel}
      </button>
      <span className="help-visually-hidden" role="status">{copied ? labels.copiedLabel : null}</span>
    </>
  );
}

/** Text to copy: a sentence for a chat, or a command when it has a language. */
function CopyBlock({ text, name, caption, language, labels }: { text: string; name: string; caption?: string; language?: string; labels: BlockLabels }) {
  return (
    <figure className={`help-code-block help-copy-block${language ? "" : " help-send-block"}`}>
      <figcaption>{caption}</figcaption>
      <CopyButton text={text} name={name} labels={labels} />
      <pre><code data-language={language}>{text}</code></pre>
    </figure>
  );
}

// A screenshot that opens enlarged in a modal dialog. The native <dialog> traps focus, closes on Escape
// and returns focus to the button that opened it.
function ZoomableImage({ image, labels, className, eager }: { image: HavenHelpImage; labels: ZoomLabels; className: string; eager?: boolean }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <figure className={className}>
      <button
        type="button"
        className="help-zoom-trigger"
        aria-haspopup="dialog"
        aria-label={`${labels.zoomLabel}: ${image.alt}`}
        onClick={() => dialogRef.current?.showModal()}
      >
        <img src={image.src} srcSet={image.srcSet} sizes={image.sizes} alt="" width={image.width} height={image.height} loading={eager ? undefined : "lazy"} />
        <span className="help-zoom-badge" aria-hidden="true">
          <MagnifyingGlassPlus weight="bold" />
        </span>
      </button>
      {image.caption ? <figcaption>{image.caption}</figcaption> : null}
      <dialog
        ref={dialogRef}
        // Fitting a tall picture to the screen's height would shrink it, so that one scrolls instead.
        className={`help-zoom-dialog${image.width / image.height < 0.8 ? " help-zoom-tall" : ""}`}
        aria-label={image.alt}
        onClick={(event) => {
          // A click on the backdrop lands on the dialog element itself.
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="help-zoom-frame">
          <button type="button" className="help-zoom-close" onClick={close} aria-label={labels.closeLabel}>
            <X aria-hidden="true" weight="bold" />
          </button>
          <div className="help-zoom-scroll">
            <img
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              // Not shown until the dialog opens, so don't fetch it with the page.
              loading="lazy"
              style={{ "--zoom-natural-width": `${image.width}px`, "--zoom-ratio": image.width / image.height } as CSSProperties}
            />
          </div>
          {image.caption ? <p className="help-zoom-caption">{image.caption}</p> : null}
        </div>
      </dialog>
    </figure>
  );
}

// Lets a long setting key wrap after its dots only. <wbr> adds no character, so a copied key stays exact.
function rowHeader(text: string) {
  if (!/^\w+(\.\w+)+$/.test(text)) return text;
  return text.split(/(?<=\.)/).map((part, index) => <Fragment key={index}>{index > 0 ? <wbr /> : null}{part}</Fragment>);
}

// Turns `code` and [links](https://…) in a text into elements.
function richText(text: string) {
  return text.split(/(`[^`]+`|\[[^\]]+\]\(https:[^)]+\))/).map((part, index) => {
    if (index % 2 === 0) return part;
    if (part.startsWith("`")) return <code className="help-inline-code" key={index}>{part.slice(1, -1)}</code>;
    const [label, href] = part.slice(1, -1).split("](");
    return <a className="help-inline-link" href={href} target="_blank" rel="noreferrer" key={index}>{label}</a>;
  });
}

function HelpBlock({ block, labels }: { block: HavenHelpBlock; labels: BlockLabels }) {
  switch (block.type) {
    case "paragraph":
      return <p className="help-section-intro">{richText(block.text)}</p>;
    case "facts":
      return (
        <ul className="help-card-grid">
          {block.items.map((item) => (
            <li key={item.id}>
              <h3>{keepTogether(item.title)}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      );
    case "steps":
      return (
        <div className="help-steps-block">
          <h3>{keepTogether(block.title)}</h3>
          <ol className="help-steps">
            {block.items.map((item) => (
              <li key={item.id}>
                <h4>{keepTogether(item.title)}</h4>
                <p>{richText(item.body)}</p>
                {item.send ? <CopyBlock text={item.send} name={item.title} caption={labels.sendLabel} labels={labels} /> : null}
                {item.commands?.map((command) => <CopyBlock text={command.code} name={command.caption} caption={command.caption} language={command.language} labels={labels} key={command.code} />)}
                {(item.images ?? (item.image ? [item.image] : [])).map((image) => <ZoomableImage image={image} labels={labels} className="help-step-image" key={image.src} />)}
              </li>
            ))}
          </ol>
        </div>
      );
    case "note":
    case "warning":
      return (
        <aside className={`help-callout help-callout-${block.type}`}>
          <h3>{keepTogether(block.title)}</h3>
          <p>{richText(block.text)}</p>
        </aside>
      );
    case "code":
      if (block.copy) return <CopyBlock text={block.code} name={block.caption ?? block.code} caption={block.caption} language={block.language} labels={labels} />;
      return (
        <figure className="help-code-block">
          {block.caption ? <figcaption>{block.caption}</figcaption> : null}
          <pre><code data-language={block.language}>{block.code}</code></pre>
        </figure>
      );
    case "image":
      return <ZoomableImage image={block} labels={labels} className="help-content-image" />;
    case "table":
      return (
        <div className="help-table-wrap">
          {/* Narrow screens stack the cells with CSS, which would drop the table's meaning: hence the roles. */}
          <table className={`help-table${block.columns.length > 2 ? " help-table-labelled" : ""}`} role="table">
            <thead role="rowgroup">
              <tr role="row">{block.columns.map((column) => <th scope="col" role="columnheader" key={column}>{column}</th>)}</tr>
            </thead>
            <tbody role="rowgroup">
              {block.rows.map((row) => (
                <tr role="row" key={row[0]}>
                  {row.map((cell, index) => (index === 0 ? <th scope="row" role="rowheader" key={index}>{rowHeader(cell)}</th> : <td role="cell" data-label={block.columns[index]} key={index}>{richText(cell)}</td>))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default:
      return assertNever(block);
  }
}

export default function HavenHelpApp({ product, language }: { product: HelpProduct; language: HavenHelpLanguage }) {
  const content = product.content[language];
  const sections = content.sections.filter((section) => section.status === "published");
  const homePath = language === "ko" ? "/ko/" : "/";
  const alternatePath = language === "ko" ? product.path : `/ko${product.path}`;
  const alternateLabel = language === "ko" ? "EN" : "한국어";
  const mailSubject = product.mailSubject[language];
  const heroImage = product.heroImage[language];

  useEffect(scrollToInitialHash, []);

  const keepPlace = (event: MouseEvent<HTMLAnchorElement>) => {
    event.currentTarget.href = `${alternatePath}${currentSectionHash()}`;
  };

  return (
    <>
      <a className="skip-link" href="#help-content">{content.meta.skipLabel}</a>
      <header className="help-header">
        <div className="shell help-header-inner">
          <a className="help-brand" href={homePath} aria-label={content.meta.homeLabel}>
            <img src="/assets/brand/cellaxon-lockup.png" alt="CELLAXON" width="416" height="74" />
          </a>
          <nav className="help-header-actions" aria-label={content.meta.headerNavLabel}>
            <a className="help-home-link" href={`${homePath}${product.overviewAnchor}`}>
              <ArrowLeft aria-hidden="true" weight="bold" />
              {language === "ko" ? "제품 소개로 돌아가기" : "Back to product overview"}
            </a>
            <a className="help-language-link" href={alternatePath} onClick={keepPlace} lang={language === "ko" ? "en" : "ko"} hrefLang={language === "ko" ? "en" : "ko"} aria-label={language === "ko" ? "English" : undefined}>
              {alternateLabel}
            </a>
          </nav>
        </div>
      </header>

      <main id="help-content">
        <section className="help-hero">
          <div className={`shell help-hero-inner${heroImage.height > heroImage.width ? " help-hero-tall" : ""}`}>
            <div className="help-hero-copy">
              <div className="help-product-mark">
                <img src={product.icon} alt="" width="80" height="80" />
                <span>{content.hero.status}</span>
              </div>
              <h1>{keepTogether(content.hero.title)}</h1>
              <p className="help-hero-lead">{content.hero.lead}</p>
              <p className="help-release-note">{content.hero.note}</p>
              {product.links ? (
                <div className="help-hero-links">
                  {product.links.map((link) => (
                    <a className="button button-outline" href={link.href} target="_blank" rel="noreferrer" key={link.href}>
                      {link.label[language]}
                      <ArrowUpRight aria-hidden="true" weight="bold" />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>
            <ZoomableImage image={{ ...heroImage, alt: content.hero.mediaAlt }} labels={content.meta} className="help-hero-media" eager />
          </div>
        </section>

        <div className="shell help-layout">
          <div className="help-toc">
            <p>{content.meta.tocTitle}</p>
            <nav aria-label={content.meta.tocLabel}>
              <ol>
                {sections.map((section) => (
                  <li key={section.id}><a href={`#${section.id}`}>{section.label}</a></li>
                ))}
              </ol>
            </nav>
          </div>

          <div className="help-sections">
            {sections.map((section) => (
              <section className="help-section" id={section.id} key={section.id}>
                <p className="help-section-label">{section.label}</p>
                <h2>{keepTogether(section.title)}</h2>
                {section.blocks.map((block) => <HelpBlock block={block} labels={content.meta} key={block.id} />)}
                {section.id === product.contactSectionId ? (
                  <a className="button button-outline help-contact" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(mailSubject)}`}>
                    <EnvelopeSimple aria-hidden="true" weight="bold" />
                    {content.meta.contactLabel}
                  </a>
                ) : null}
              </section>
            ))}

            {content.boundary.title && content.boundary.body ? (
              <aside className="help-boundary-note">
                <ShieldCheck aria-hidden="true" weight="duotone" />
                <div>
                  <h2>{keepTogether(content.boundary.title)}</h2>
                  <p>{content.boundary.body}</p>
                </div>
              </aside>
            ) : null}
          </div>
        </div>
      </main>

      <footer className="help-footer">
        <div className="shell help-footer-inner">
          <p>{content.boundary.footerLine}</p>
          <a href={homePath}>
            cellaxon.com
            <ArrowRight aria-hidden="true" weight="bold" />
          </a>
        </div>
      </footer>
    </>
  );
}

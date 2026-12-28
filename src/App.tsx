import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpenText,
  CaretDown,
  EnvelopeSimple,
  Eye,
  HardDrives,
  List,
  MagnifyingGlassPlus,
  SealCheck,
  X,
} from "@phosphor-icons/react";
import { copy, type Language } from "./content";
import { allSourceOpen, licenses } from "./licenses";
import { keepTogether } from "./text";

const CONTACT_EMAIL = "contact@cellaxon.com";
const GITHUB_URL = "https://github.com/cellaxon";
const SEOGO_URL = "https://github.com/cellaxon/seogo";
const SEOGO_START_URL = {
  en: `${SEOGO_URL}/blob/main/README.md#start-in-orca`,
  ko: `${SEOGO_URL}/blob/main/README.ko.md#orca에서-시작하기`,
};
const RANVIER_URL = "https://ranvier.studio/";
const DEVPULSE_URL = "https://marketplace.visualstudio.com/items?itemName=cellaxon.cellaxon-devpulse";
const DEVPULSE_OPENVSX_URL = "https://open-vsx.org/extension/cellaxon/cellaxon-devpulse";
const DEVPULSE_SOURCE_URL = "https://github.com/cellaxon/cellaxon-devpulse";
const CODEMAP_SOURCE_URL = "https://github.com/cellaxon/code-map";
const CODEMAP_URL = "https://marketplace.visualstudio.com/items?itemName=cellaxon.cellaxon-code-map";
const CODEMAP_OPENVSX_URL = "https://open-vsx.org/extension/cellaxon/cellaxon-code-map";
const HAVEN_VSCODE_URL = "https://marketplace.visualstudio.com/items?itemName=cellaxon.haven-vscode";
const HAVEN_VSCODE_OPENVSX_URL = "https://open-vsx.org/extension/cellaxon/haven-vscode";
const HAVEN_VSCODE_SOURCE_URL = "https://github.com/cellaxon/haven-vscode";
const HAVEN_DESKTOP_SOURCE_URL = "https://github.com/cellaxon/haven-desktop";
const SCREEN_ROTATE_MS = 6000;

const languageMetadata = {
  en: {
    path: "/",
    locale: "en_US",
    title: "CELLAXON — Complex systems, made visible.",
    description: "CELLAXON builds developer tools for Git activity, API paths, local containers, and workflows, plus seogo, a place to hear from several AI personas.",
  },
  ko: {
    path: "/ko/",
    locale: "ko_KR",
    title: "CELLAXON — 복잡한 시스템을 한눈에.",
    description: "CELLAXON은 Git 활동 이력, API 경로, 로컬 컨테이너, 워크플로를 직접 확인하고 검증할 수 있는 개발자 도구와 여러 AI 인물에게 의견을 듣는 seogo를 만듭니다.",
  },
} as const;

// 확장 화면은 글자가 언어마다 달라서 언어별 스크린샷을 쓴다(확장 매뉴얼의 데모 데이터 화면).
const codemapScreenIds = ["overview", "search", "table", "filled"] as const;
const devpulseScreens = {
  en: { src: "/assets/products/devpulse/overview-en.png", width: 1600, height: 1000 },
  ko: { src: "/assets/products/devpulse/overview-ko.png", width: 1600, height: 1000 },
} as const;
const havenVscodeScreenIds = ["containers", "logs", "files"] as const;

const approachIcons = [Eye, HardDrives, SealCheck] as const;

function setMetaContent(selector: string, value: string) {
  document.querySelector<HTMLMetaElement>(selector)?.setAttribute("content", value);
}

function prefersReducedMotion() {
  // 빌드할 때는 window가 없다. 이 값은 그려지는 내용에 영향을 주지 않는다.
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// 스크롤로 나타나는 요소를 한 관찰자가 맡는다. 숨김 CSS는 관찰자가 실제로 만들어졌을 때
// 붙는 html.reveal-ready 아래에서만 적용되므로, 스크립트가 돌지 않거나 관찰자를 쓸 수 없는
// 환경에서는 내용이 그대로 보인다.
let revealObserver: IntersectionObserver | null | undefined;

function getRevealObserver() {
  if (revealObserver !== undefined) return revealObserver;
  if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
    revealObserver = null;
    return revealObserver;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute("data-revealed", "");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
  );
  document.documentElement.classList.add("reveal-ready");
  revealObserver = observer;
  return revealObserver;
}

/** data-reveal 요소에 ref로 붙인다. 나중에 마운트되는 요소도 같은 방식으로 관찰된다. */
function revealRef(element: HTMLElement | null) {
  if (!element) return;
  // 미리 그려진 HTML에서 이미 보이던 내용은 숨겼다가 다시 나타나게 하지 않는다.
  if (element.getBoundingClientRect().top < window.innerHeight) {
    element.setAttribute("data-revealed", "");
    return;
  }
  const observer = getRevealObserver();
  if (!observer) return;
  observer.observe(element);
  return () => observer.unobserve(element);
}

function ExternalArrow() {
  return <ArrowUpRight aria-hidden="true" weight="bold" />;
}

function Header({ language, onLanguageChange }: { language: Language; onLanguageChange: (language: Language) => void }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const text = copy[language].nav;
  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className={scrolled ? "site-header is-scrolled" : "site-header"}>
      <div className="shell header-inner">
        <a className="brand" href="#top" aria-label={text.home} onClick={closeMenu}>
          <img src="/assets/brand/cellaxon-lockup.png" alt="CELLAXON" />
        </a>

        <button
          className="menu-button"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? text.close : text.menu}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <List aria-hidden="true" />}
        </button>

        <nav id="primary-navigation" className={menuOpen ? "primary-nav is-open" : "primary-nav"} aria-label={text.primaryLabel}>
          <a href="#products" onClick={closeMenu}>{text.products}</a>
          <a href="#approach" onClick={closeMenu}>{text.approach}</a>
          <a href="#company" onClick={closeMenu}>{text.company}</a>
          <a className="nav-contact" href={`mailto:${CONTACT_EMAIL}`} onClick={closeMenu}>{text.contact}</a>
        </nav>

        <div className="header-actions">
          <div className="language-control" role="group" aria-label={text.languageLabel}>
            <button type="button" lang="en" aria-label="English" className={language === "en" ? "is-active" : ""} aria-pressed={language === "en"} onClick={() => { onLanguageChange("en"); closeMenu(); }}>EN</button>
            <span aria-hidden="true">/</span>
            <button type="button" lang="ko" className={language === "ko" ? "is-active" : ""} aria-pressed={language === "ko"} onClick={() => { onLanguageChange("ko"); closeMenu(); }}>한국어</button>
          </div>
          <a className="button button-outline button-compact" href={`mailto:${CONTACT_EMAIL}`} onClick={closeMenu}>{text.contact}</a>
        </div>
      </div>
    </header>
  );
}

function Hero({ language }: { language: Language }) {
  const text = copy[language].hero;

  return (
    <section className="hero shell" id="top">
      <div className="hero-copy">
        <h1>
          <span>{text.titleLead}</span>{" "}
          <span className="gradient-text">{text.titleAccent}</span>
        </h1>
        <p>{text.body}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#products">
            {text.primary}
            <ArrowRight aria-hidden="true" weight="bold" />
          </a>
          <a className="button button-outline" href={`mailto:${CONTACT_EMAIL}`}>{text.secondary}</a>
        </div>
      </div>
      <figure className="hero-visual" aria-label={text.visualAlt}>
        <div className="hero-visual-frame">
          <img src="/assets/hero/neural-signal.png" alt="" width="1536" height="1024" />
          {/* 그림 속 신호 마디 위치(%)에 맞춘 파동. 축삭을 따라 세포체로 차례로 번진다. */}
          <span className="signal-pulse signal-pulse-1" aria-hidden="true" />
          <span className="signal-pulse signal-pulse-2" aria-hidden="true" />
          <span className="signal-pulse signal-pulse-3" aria-hidden="true" />
          <span className="signal-pulse signal-pulse-soma" aria-hidden="true" />
          <span className="signal-pulse signal-pulse-violet" aria-hidden="true" />
        </div>
      </figure>
    </section>
  );
}

type ProductRowProps = {
  id?: string;
  reverse?: boolean;
  logoSrc: string;
  logoClassName?: string;
  name: string;
  statusKind: "available" | "preview";
  statusLabel: string;
  license: string;
  subtitle: string;
  statement: string;
  points: readonly string[];
  /** 좁은 화면에서 요점 목록을 펴고 접는 버튼의 문구. */
  pointsShowLabel: string;
  pointsHideLabel: string;
  /** 요점 목록 아래에 오는 링크·안내문. */
  footer: ReactNode;
  media: ReactNode;
};

function ProductRow(props: ProductRowProps) {
  const logoClassName = props.logoClassName ? `product-logo ${props.logoClassName}` : "product-logo";
  // 넓은 화면에서는 CSS가 목록을 항상 보여 주고 버튼을 숨긴다. 이 상태는 좁은 화면에서만 뜻이 있다.
  const [pointsOpen, setPointsOpen] = useState(false);
  const pointsId = useId();

  return (
    <article className={props.reverse ? "product-row product-row-reverse" : "product-row"} id={props.id} data-reveal ref={revealRef}>
      <div className="product-copy">
        <div className="product-head">
          <img className={logoClassName} src={props.logoSrc} alt="" />
          <div>
            <div className="product-tags">
              <span className={`status-chip status-${props.statusKind}`}>
                <span className="status-dot" aria-hidden="true" />
                {props.statusLabel}
              </span>
              <span className="license-tag">{props.license}</span>
            </div>
            <h4>{keepTogether(props.name)}</h4>
          </div>
        </div>
        <p className="product-subtitle">{props.subtitle}</p>
        <p className="product-statement">{keepTogether(props.statement)}</p>
        <button
          className="points-toggle"
          type="button"
          aria-expanded={pointsOpen}
          aria-controls={pointsId}
          onClick={() => setPointsOpen((open) => !open)}
        >
          {pointsOpen ? props.pointsHideLabel : props.pointsShowLabel}
          <CaretDown aria-hidden="true" weight="bold" />
        </button>
        <ul className={pointsOpen ? "product-points" : "product-points is-collapsed"} id={pointsId}>
          {props.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        {props.footer}
      </div>
      {props.media}
    </article>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="text-link" href={href} target="_blank" rel="noreferrer">
      {children}
      <ExternalArrow />
    </a>
  );
}

function HelpLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a className="text-link" href={href}>
      <BookOpenText aria-hidden="true" weight="bold" />
      {children}
    </a>
  );
}

type ZoomLabels = { zoom: string; close: string };

/** 스크린샷을 화면 가득 보여 주는 창. 어디를 눌러도, Esc를 눌러도 닫힌다. */
function Lightbox({ src, alt, closeLabel, onClose }: { src: string; alt: string; closeLabel: string; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog className="lightbox" ref={dialogRef} onClose={onClose} onClick={() => dialogRef.current?.close()}>
      <button className="lightbox-close" type="button" aria-label={closeLabel}>
        <X aria-hidden="true" weight="bold" />
      </button>
      <div className="lightbox-scroll">
        <img src={src} alt={alt} />
      </div>
    </dialog>
  );
}

/** 스크린샷 위에 얹는 "크게 보기" 표시. 버튼 이름은 이 글자와 스크린샷 alt가 함께 만든다. */
function ZoomHint({ label }: { label: string }) {
  return (
    <span className="zoom-hint">
      <MagnifyingGlassPlus aria-hidden="true" weight="bold" />
      {label}
    </span>
  );
}

function ZoomMedia({ src, alt, width, height, labels }: { src: string; alt: string; width: number; height: number; labels: ZoomLabels }) {
  const [zoomed, setZoomed] = useState(false);

  return (
    <div className="product-media">
      <button className="media-zoom" type="button" onClick={() => setZoomed(true)}>
        <img src={src} alt={alt} width={width} height={height} loading="lazy" />
        <ZoomHint label={labels.zoom} />
      </button>
      {zoomed && <Lightbox src={src} alt={alt} closeLabel={labels.close} onClose={() => setZoomed(false)} />}
    </div>
  );
}

type TabbedScreen = { id: string; src: string; tab: string; alt: string };

/** 탭으로 고르는 스크린샷 묶음. 화면에 보이는 동안 자동으로 넘어가고, 누르면 크게 보인다. */
function ScreenTabs({ screens, width, height, tabsLabel, labels }: {
  screens: readonly TabbedScreen[];
  width: number;
  height: number;
  tabsLabel: string;
  labels: ZoomLabels;
}) {
  const [active, setActive] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  // 탭을 직접 고르면 자동 전환을 끝내고, 마우스를 올리거나 포커스가 들어와 있는 동안에는 잠시 멈춘다.
  const [autoRotate, setAutoRotate] = useState(() => !prefersReducedMotion());
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [inView, setInView] = useState(false);
  const mediaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = mediaRef.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.4 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const rotating = autoRotate && inView && !hovered && !focused && !zoomed;
  const activeScreen = screens[active];
  const screenCount = screens.length;

  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => setActive((index) => (index + 1) % screenCount), SCREEN_ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [rotating, screenCount]);

  const choose = (index: number) => {
    setActive(index);
    setAutoRotate(false);
  };

  return (
    <div
      className="product-media haven-media"
      ref={mediaRef}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
    >
      <div className="haven-tabs" role="group" aria-label={tabsLabel}>
        {screens.map((screen, index) => (
          <button
            key={screen.id}
            type="button"
            className={index === active ? "is-active" : ""}
            aria-pressed={index === active}
            onClick={() => choose(index)}
          >
            {screen.tab}
          </button>
        ))}
      </div>
      <button className="media-zoom haven-screens" type="button" onClick={() => setZoomed(true)}>
        {screens.map((screen, index) => (
          <img
            key={screen.id}
            className={index === active ? "is-active" : ""}
            src={screen.src}
            alt={index === active ? screen.alt : ""}
            aria-hidden={index === active ? undefined : true}
            width={width}
            height={height}
            loading="lazy"
          />
        ))}
        <ZoomHint label={labels.zoom} />
      </button>
      {zoomed && <Lightbox src={activeScreen.src} alt={activeScreen.alt} closeLabel={labels.close} onClose={() => setZoomed(false)} />}
    </div>
  );
}

type PersonaLine = { persona: "sora" | "ben" | "seorangi"; name: string; role: string; line: string };

function PersonaAnswer({ answer }: { answer: PersonaLine }) {
  return (
    <div className="persona-answer">
      <span className={`persona-avatar persona-${answer.persona}`} aria-hidden="true">
        {answer.persona === "seorangi"
          ? <img src="/assets/products/seogo-icon.webp" alt="" width="38" height="38" loading="lazy" />
          : answer.persona === "sora" ? "🐰" : "🐻"}
      </span>
      <div>
        <p className="persona-name"><strong>{answer.name}</strong> <small>{answer.role}</small></p>
        <p className="chat-bubble">{answer.line}</p>
      </div>
    </div>
  );
}

/** seogo의 쓰임을 그린 대화 그림. 실제 화면이 아니므로 캡션을 빼지 않는다. */
function PersonaChat({ language }: { language: Language }) {
  const text = copy[language].products.seogo.chat;
  const [mockupTitle, ...mockupButtons] = text.mockup;

  return (
    <figure className="persona-chat">
      <p className="chat-room">{text.room}</p>
      <p className="chat-bubble chat-mine">{text.question}</p>
      <div className="chat-mockup">
        <p>{mockupTitle}</p>
        <ul>
          {mockupButtons.map((button) => <li key={button}>{button}</li>)}
        </ul>
      </div>
      {text.answers.map((answer) => <PersonaAnswer key={answer.persona} answer={answer} />)}
      <p className="chat-bubble chat-mine chat-follow-up">{text.followUp}</p>
      <PersonaAnswer answer={text.followUpAnswer} />
      <dl className="chat-traits">
        {text.traits.map((trait) => (
          <div key={trait.label}>
            <dt>{trait.label}</dt>
            {trait.items.map((item) => <dd key={item}>{item}</dd>)}
          </div>
        ))}
      </dl>
      <figcaption>{text.caption}</figcaption>
    </figure>
  );
}

function ProductGuide({ language }: { language: Language }) {
  const text = copy[language].products.guide;
  const items = [
    { href: "#devpulse", task: text.devpulse, name: "DevPulse", icon: "/assets/products/devpulse-icon.png" },
    { href: "#haven-vscode", task: text.havenVscode, name: "Haven for VS Code", icon: "/assets/products/haven-icon.svg" },
    { href: "#code-map", task: text.codemap, name: "Code Map", icon: "/assets/products/code-map-icon.png" },
    { href: "#seogo", task: text.seogo, name: "seogo", icon: "/assets/products/seogo-icon.webp" },
    { href: "#ranvier", task: text.ranvier, name: "Ranvier", icon: "/assets/products/ranvier-logo.svg" },
  ];

  return (
    <div className="product-guide" data-reveal ref={revealRef}>
      <h3>{text.title}</h3>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href}>
              <strong>{item.task}</strong>
              <span>
                <img src={item.icon} alt="" width="24" height="24" />
                {item.name}
                <ArrowDown aria-hidden="true" weight="bold" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Products({ language }: { language: Language }) {
  const text = copy[language].products;
  const { ranvier, seogo, devpulse, codemap, haven, havenVscode } = text;
  const zoomLabels = { zoom: text.zoom, close: text.zoomClose };
  const pointsLabels = { pointsShowLabel: text.pointsShow, pointsHideLabel: text.pointsHide };
  const helpUrl = (product: string) => `${language === "ko" ? "/ko" : ""}/products/${product}/`;
  const licenseLabel = (product: keyof typeof licenses) => (licenses[product] === "free" ? text.freeLabel : licenses[product]);
  const codemapTabbedScreens = codemapScreenIds.map((id) => ({
    id,
    src: `/assets/products/code-map/${id}-${language}.webp`,
    tab: codemap.tabs[id],
    alt: codemap.mediaAlt[id],
  }));
  const havenVscodeTabbedScreens = havenVscodeScreenIds.map((id) => ({
    id,
    src: `/assets/products/haven-vscode/${id}-${language}.png`,
    tab: havenVscode.tabs[id],
    alt: havenVscode.mediaAlt[id],
  }));

  return (
    <section className="products-section" id="products">
      <div className="shell">
        <div className="section-heading" data-reveal ref={revealRef}>
          <p className="section-label">{text.label}</p>
          <h2>{text.title}</h2>
          <p>{allSourceOpen ? text.bodyOpenSource : text.body}</p>
        </div>
        <ProductGuide language={language} />

        <h3 className="product-group">{keepTogether(text.groups.vscode)}</h3>
        <div className="product-list">
          <ProductRow
            id="devpulse"
            logoSrc="/assets/products/devpulse-icon.png"
            name="CELLAXON DevPulse"
            statusKind="available"
            statusLabel={text.availableStatus}
            license={licenseLabel("devpulse")}
            {...pointsLabels}
            subtitle={devpulse.subtitle}
            statement={devpulse.statement}
            points={devpulse.points}
            footer={
              <div className="product-links">
                <ExternalLink href={DEVPULSE_URL}>{devpulse.action}</ExternalLink>
                <ExternalLink href={DEVPULSE_OPENVSX_URL}>{devpulse.openVsxAction}</ExternalLink>
                <ExternalLink href={DEVPULSE_SOURCE_URL}>{text.sourceAction}</ExternalLink>
                <HelpLink href={helpUrl("devpulse")}>{devpulse.helpAction}</HelpLink>
              </div>
            }
            media={<ZoomMedia {...devpulseScreens[language]} alt={devpulse.mediaAlt} labels={zoomLabels} />}
          />
          <ProductRow
            id="haven-vscode"
            reverse
            logoSrc="/assets/products/haven-icon.svg"
            name="Haven for VS Code"
            statusKind="available"
            statusLabel={text.availableStatus}
            license={licenseLabel("havenVscode")}
            {...pointsLabels}
            subtitle={havenVscode.subtitle}
            statement={havenVscode.statement}
            points={havenVscode.points}
            footer={
              <>
                <div className="product-links">
                  <ExternalLink href={HAVEN_VSCODE_URL}>{havenVscode.action}</ExternalLink>
                  <ExternalLink href={HAVEN_VSCODE_OPENVSX_URL}>{havenVscode.openVsxAction}</ExternalLink>
                  <ExternalLink href={HAVEN_VSCODE_SOURCE_URL}>{text.sourceAction}</ExternalLink>
                  <HelpLink href={helpUrl("haven-vscode")}>{havenVscode.helpAction}</HelpLink>
                </div>
                <p className="product-disclaimer">{havenVscode.disclaimer}</p>
              </>
            }
            media={
              // 언어를 바꾸면 스크린샷도 바뀌므로, 고른 탭과 자동 전환 상태를 새로 시작한다.
              <ScreenTabs
                key={language}
                screens={havenVscodeTabbedScreens}
                width={1600}
                height={1000}
                tabsLabel={havenVscode.tabsLabel}
                labels={zoomLabels}
              />
            }
          />
          <ProductRow
            id="code-map"
            logoSrc="/assets/products/code-map-icon.png"
            name="CELLAXON Code Map"
            statusKind="preview"
            statusLabel={text.previewStatus}
            license={licenseLabel("codemap")}
            {...pointsLabels}
            subtitle={codemap.subtitle}
            statement={codemap.statement}
            points={codemap.points}
            footer={
              <div className="product-links">
                <ExternalLink href={CODEMAP_URL}>{codemap.action}</ExternalLink>
                <ExternalLink href={CODEMAP_OPENVSX_URL}>{codemap.openVsxAction}</ExternalLink>
                <ExternalLink href={CODEMAP_SOURCE_URL}>{text.sourceAction}</ExternalLink>
                <HelpLink href={helpUrl("code-map")}>{codemap.helpAction}</HelpLink>
              </div>
            }
            media={
              <ScreenTabs
                key={language}
                screens={codemapTabbedScreens}
                width={1600}
                height={1000}
                tabsLabel={codemap.tabsLabel}
                labels={zoomLabels}
              />
            }
          />
        </div>

        <h3 className="product-group">{text.groups.agents}</h3>
        <div className="product-list">
          <ProductRow
            id="seogo"
            logoSrc="/assets/products/seogo-icon.webp"
            logoClassName="seogo-logo"
            name={seogo.name}
            statusKind="preview"
            statusLabel={text.previewStatus}
            license={licenseLabel("seogo")}
            {...pointsLabels}
            subtitle={seogo.subtitle}
            statement={seogo.statement}
            points={seogo.points}
            footer={
              <>
                <p className="product-origin">{seogo.origin}</p>
                <div className="product-links">
                  <ExternalLink href={SEOGO_START_URL[language]}>{seogo.startAction}</ExternalLink>
                  <ExternalLink href={SEOGO_URL}>{seogo.action}</ExternalLink>
                  <HelpLink href={helpUrl("seogo")}>{seogo.helpAction}</HelpLink>
                </div>
                <p className="product-disclaimer">{seogo.disclaimer}</p>
              </>
            }
            media={<PersonaChat language={language} />}
          />
        </div>

        <h3 className="product-group">{text.groups.rust}</h3>
        <div className="product-list">
          <ProductRow
            id="ranvier"
            logoSrc="/assets/products/ranvier-logo.svg"
            logoClassName="ranvier-logo"
            name="Ranvier"
            statusKind="available"
            statusLabel={text.availableStatus}
            license={licenseLabel("ranvier")}
            {...pointsLabels}
            subtitle={ranvier.subtitle}
            statement={ranvier.statement}
            points={ranvier.points}
            footer={
              <div className="product-links">
                <ExternalLink href={RANVIER_URL}>{ranvier.action}</ExternalLink>
              </div>
            }
            media={<ZoomMedia src="/assets/products/ranvier/code-schematic.webp" alt={ranvier.mediaAlt} width={1720} height={906} labels={zoomLabels} />}
          />
        </div>

        <h3 className="product-group">{text.groups.preparing}</h3>
        <article className="upcoming-product" id="haven" data-reveal ref={revealRef}>
          <img className="product-logo" src="/assets/products/haven-icon.svg" alt="" />
          <div>
            <div className="upcoming-head">
              <h4>CELLAXON Haven Desktop</h4>
              <span className="license-tag">{licenseLabel("havenDesktop")}</span>
            </div>
            <p>{haven.body}</p>
            <p className="product-disclaimer">{haven.disclaimer}</p>
          </div>
          <div className="product-links">
            <ExternalLink href={HAVEN_DESKTOP_SOURCE_URL}>{text.sourceAction}</ExternalLink>
            <HelpLink href={helpUrl("haven-desktop")}>{haven.helpAction}</HelpLink>
            <a className="text-link" href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(haven.mailSubject)}`}>
              <EnvelopeSimple aria-hidden="true" weight="bold" />
              {haven.action}
            </a>
          </div>
          <figure className="upcoming-media">
            <ZoomMedia src={`/assets/products/haven-desktop/containers-${language}.webp`} alt={haven.mediaAlt} width={2348} height={526} labels={zoomLabels} />
            <figcaption>{haven.mediaCaption}</figcaption>
          </figure>
        </article>
      </div>
    </section>
  );
}

function Approach({ language }: { language: Language }) {
  const text = copy[language].approach;

  return (
    <section className="approach-section" id="approach">
      <div className="shell">
        <div className="approach-heading" data-reveal ref={revealRef}>
          <p className="section-label">{text.label}</p>
          <h2>{text.title}</h2>
        </div>
        <ul className="approach-grid">
          {text.items.map((item, index) => {
            const Icon = approachIcons[index];
            return (
              <li key={item.title} data-reveal ref={revealRef} style={{ transitionDelay: `${index * 90}ms` }}>
                <span className="approach-icon" aria-hidden="true"><Icon weight="regular" /></span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Company({ language }: { language: Language }) {
  const text = copy[language].company;

  return (
    <section className="company-section shell" id="company">
      <div className="section-heading company-intro" data-reveal ref={revealRef}>
        <p className="section-label">{text.label}</p>
        <h2>{text.title}</h2>
        <p>{text.body}</p>
      </div>
      <div className="company-details" data-reveal ref={revealRef}>
        <div><span>{text.addressLabel}</span><p>{text.address}</p></div>
        <div><span>{text.emailLabel}</span><p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p></div>
        <div><span>{text.phoneLabel}</span><p><a href="tel:+823180433215">+82-31-8043-3215</a></p></div>
        <div>
          <span>{text.linksLabel}</span>
          <div className="company-links">
            <a href={GITHUB_URL} target="_blank" rel="noreferrer">{text.github}<ExternalArrow /></a>
            <a href="https://blog.cellaxon.com" target="_blank" rel="noreferrer">{text.blog}<ExternalArrow /></a>
            <a href="https://www.linkedin.com/company/cellaxon" target="_blank" rel="noreferrer">{text.linkedin}<ExternalArrow /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactCta({ language }: { language: Language }) {
  const text = copy[language].cta;

  return (
    <section className="cta-section">
      <div className="shell cta-inner" data-reveal ref={revealRef}>
        <div>
          <h2>{text.title}</h2>
          <p>{text.body}</p>
        </div>
        <a className="button button-primary" href={`mailto:${CONTACT_EMAIL}`}>
          <EnvelopeSimple aria-hidden="true" weight="bold" />
          {text.action}
        </a>
      </div>
    </section>
  );
}

function Footer({ language }: { language: Language }) {
  const text = copy[language].footer;
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <img src="/assets/brand/cellaxon-lockup-white.png" alt="CELLAXON" />
        <p>{text.line}</p>
        <p>{text.copyright}</p>
      </div>
    </footer>
  );
}

export default function App({ initialLanguage }: { initialLanguage: Language }) {
  const [language, setLanguage] = useState<Language>(initialLanguage);

  useEffect(() => {
    const metadata = languageMetadata[language];
    document.documentElement.lang = language;
    const url = new URL(window.location.href);
    url.pathname = metadata.path;
    url.searchParams.delete("lang");
    window.history.replaceState({}, "", url);
    document.title = metadata.title;
    setMetaContent('meta[name="description"]', metadata.description);
    setMetaContent('meta[property="og:title"]', metadata.title);
    setMetaContent('meta[property="og:description"]', metadata.description);
    setMetaContent('meta[property="og:locale"]', metadata.locale);
    setMetaContent('meta[property="og:url"]', `https://cellaxon.com${metadata.path}`);
    setMetaContent('meta[property="og:image"]', `https://cellaxon.com/assets/og/home-${language}.png`);
    setMetaContent('meta[property="og:image:alt"]', metadata.title);
    document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.setAttribute("href", `https://cellaxon.com${metadata.path}`);
  }, [language]);

  const text = copy[language];

  return (
    <>
      <a className="skip-link" href="#main-content">{text.nav.skip}</a>
      <Header language={language} onLanguageChange={setLanguage} />
      <main id="main-content">
        <Hero language={language} />
        <Products language={language} />
        <Approach language={language} />
        <Company language={language} />
        <ContactCta language={language} />
      </main>
      <Footer language={language} />
    </>
  );
}

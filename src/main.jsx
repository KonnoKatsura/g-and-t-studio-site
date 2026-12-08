import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Atom,
  Brush,
  Camera,
  DoorOpen,
  ExternalLink,
  Facebook,
  Feather,
  GalleryHorizontalEnd,
  Instagram,
  Music2,
  NotebookPen,
  Sparkles,
  TreePine,
  Youtube,
} from "lucide-react";
import "./styles.css";

const worldTreeUrl = "./world-tree-forest-cafe/index.html#home";
const imagePath = (fileName) => `${import.meta.env.BASE_URL}images/${fileName}`;

const chapters = [
  {
    title: "Forest Room",
    kana: "森の中の小さな制作室",
    icon: DoorOpen,
    status: "Open room",
    href: "./index.html",
    image: imagePath("g-and-t-studio-hero.png"),
    action: "◇ 制作室へ入る ◇",
    updated: true,
    variant: "forestRoom",
  },
  {
    title: "World Tree Forest Cafe",
    kana: "世界樹の森のカフェ",
    icon: TreePine,
    status: "Open chapter",
    href: worldTreeUrl,
    image: imagePath("world-tree-door.jpeg"),
    action: "◇ 森へ向かう ◇",
    featured: true,
    variant: "worldTree",
  },
  {
    title: "Shiro Atelier",
    kana: "シロちゃんと小さな制作室",
    icon: Brush,
    status: "Open atelier",
    href: "./shiro.html",
    image: imagePath("shiro-atelier-original.jpeg"),
    action: "◇ お店へ入る ◇",
    updated: true,
    variant: "shiro",
  },
  {
    title: "Music",
    kana: "AI音楽 / Suno / DTM",
    icon: Music2,
    status: "Open music",
    href: "./music.html",
    image: imagePath("coffee-until-cold-01.png"),
    action: "◇ 音を聴きに行く ◇",
    updated: true,
    variant: "music",
  },
  {
    title: "AI Lab",
    kana: "制作実験室",
    icon: Atom,
    status: "Open lab",
    href: "./ai-lab.html",
    image: imagePath("ai-lab-card.png"),
    action: "◇ 研究室へ ◇",
    updated: true,
    variant: "lab",
  },
  {
    title: "Notes / Blog",
    kana: "制作日記とエッセイ",
    icon: NotebookPen,
    status: "Updating",
    href: "./notes.html",
    image: imagePath("notes-blog-card.png"),
    action: "◇ ノートを読む ◇",
    updated: true,
    variant: "notes",
  },
  {
    title: "Gallery",
    kana: "画像と映像の保管庫",
    icon: GalleryHorizontalEnd,
    status: "Open gallery",
    href: "./gallery.html",
    image: imagePath("gallery-card.png"),
    action: "◇ 保管庫を見る ◇",
    updated: true,
    variant: "gallery",
  },
];

const statusLabels = {
  "Open chapter": "灯り点灯中",
  "Open room": "制作室OPEN",
  "Open atelier": "アトリエOPEN",
  "Open music": "演奏中",
  "Open lab": "試運転OPEN",
  Updating: "展示更新中",
  "Open gallery": "展示OPEN",
};

const updates = [
  "Sunoオリジナル曲「AI_Cyber_Songwriter」のPVを鋭意作成中。",
  "本日の気まぐれシロちゃん、不定期更新。",
  "noteを更新しました。「CodexでHPを作成！」",
];

const socials = [
  ["X", "https://x.com/GT_Studio_Site"],
  ["Instagram", "https://www.instagram.com/gt_studio_site/"],
  ["Facebook", "https://www.facebook.com/profile.php?id=61551409720440"],
  ["YouTube", "https://www.youtube.com/@g-and-t-studio-site"],
  ["note", "https://note.com/kon_0320"],
];

const navLinks = [
  ["Home", "#top"],
  ["Lanterns", "#chapters"],
  ["SNS", "#socials"],
  ["Contact", "mailto:singasongpiyo8@gmail.com"],
];

const VISITOR_COUNTER_KEY = "gt-studio-visit-count";
const VISITOR_COUNTER_VERSION_KEY = `${VISITOR_COUNTER_KEY}-version`;
const VISITOR_COUNTER_VERSION = "2";
const VISITOR_COUNTER_BASE = 320;

const nextVisitorCount = () => {
  if (typeof window === "undefined") {
    return VISITOR_COUNTER_BASE;
  }

  const storedCount = Number.parseInt(window.localStorage.getItem(VISITOR_COUNTER_KEY) || "", 10);
  const legacyEpoch = window.localStorage.getItem(`${VISITOR_COUNTER_KEY}-epoch`);
  const isLegacyResetCount = legacyEpoch && window.localStorage.getItem(VISITOR_COUNTER_VERSION_KEY) !== VISITOR_COUNTER_VERSION;
  const currentCount = Number.isFinite(storedCount)
    ? isLegacyResetCount
      ? VISITOR_COUNTER_BASE + storedCount
      : storedCount
    : VISITOR_COUNTER_BASE;
  const nextCount = Math.max(VISITOR_COUNTER_BASE, currentCount) + 1;

  window.localStorage.setItem(VISITOR_COUNTER_KEY, String(nextCount));
  window.localStorage.setItem(VISITOR_COUNTER_VERSION_KEY, VISITOR_COUNTER_VERSION);
  window.localStorage.removeItem(`${VISITOR_COUNTER_KEY}-epoch`);
  return nextCount;
};

const isKiribanCount = (count) => {
  const digits = String(count);
  return [10, 50].includes(count) || count % 100 === 0 || /^(\d)\1{2,}$/.test(digits);
};

function CursorSparkles() {
  const layerRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {
      return undefined;
    }

    let lastSparkle = 0;
    let lastTap = 0;

    const createSparkle = (event) => {
      const now = window.performance.now();

      if (!layerRef.current || now - lastSparkle < 28) {
        return;
      }

      lastSparkle = now;

      const sparkle = document.createElement("span");
      sparkle.className = "cursorSparkle";
      sparkle.style.left = `${event.clientX}px`;
      sparkle.style.top = `${event.clientY}px`;
      sparkle.style.setProperty("--sparkle-x", `${Math.random() * 24 - 12}px`);
      sparkle.style.setProperty("--sparkle-y", `${Math.random() * -18 - 8}px`);
      sparkle.style.setProperty("--sparkle-size", `${Math.random() * 5 + 5}px`);
      sparkle.style.setProperty("--sparkle-delay", `${Math.random() * 90}ms`);

      layerRef.current.appendChild(sparkle);
      sparkle.addEventListener("animationend", () => sparkle.remove(), { once: true });
    };

    const createTapBloom = (event) => {
      const now = window.performance.now();

      if (!layerRef.current || canHover || event.pointerType === "mouse" || event.isPrimary === false || now - lastTap < 260) {
        return;
      }

      lastTap = now;

      for (let index = 0; index < 4; index += 1) {
        const bloom = document.createElement("span");
        const angle = Math.random() * Math.PI * 2;
        const distance = Math.random() * 18 + 8;

        bloom.className = "cursorTapBloom cursorTapBloom-portal";
        bloom.style.left = `${event.clientX}px`;
        bloom.style.top = `${event.clientY}px`;
        bloom.style.setProperty("--tap-x", `${Math.cos(angle) * distance}px`);
        bloom.style.setProperty("--tap-y", `${Math.sin(angle) * distance}px`);
        bloom.style.setProperty("--tap-size", `${Math.random() * 5 + 7}px`);

        layerRef.current.appendChild(bloom);
        bloom.addEventListener("animationend", () => bloom.remove(), { once: true });
      }
    };

    const eventName = canHover ? "pointermove" : "pointerdown";
    const handler = canHover ? createSparkle : createTapBloom;

    window.addEventListener(eventName, handler, { passive: true });

    return () => {
      window.removeEventListener(eventName, handler);
    };
  }, []);

  return <div className="cursorSparkles" ref={layerRef} aria-hidden="true" />;
}

const scrollTargets = ["stop-lanterns", "socials", "footer"];

const scrollToElement = (element, offset = 0) => {
  if (!element) {
    return;
  }

  const top = element.getBoundingClientRect().top + window.scrollY + offset;
  window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
};

const getScrollTarget = (target) => ({
  element: document.getElementById(target),
  offset: 0,
});

function ResetScrollOnReload() {
  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const navigation = performance.getEntriesByType("navigation")[0];
    const isReload = navigation ? navigation.type === "reload" : performance.navigation?.type === 1;

    if (isReload && !window.location.hash) {
      window.requestAnimationFrame(() => window.scrollTo({ top: 0, left: 0, behavior: "auto" }));
    }

    return undefined;
  }, []);

  return null;
}

function ScrollCue() {
  const [isAtFooter, setIsAtFooter] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    const updateCue = () => {
      const footer = document.getElementById("footer");

      if (!footer) {
        return;
      }

      setIsAtFooter(footer.getBoundingClientRect().top < window.innerHeight * 0.58);
    };

    updateCue();
    window.addEventListener("scroll", updateCue, { passive: true });
    window.addEventListener("resize", updateCue);

    return () => {
      window.removeEventListener("scroll", updateCue);
      window.removeEventListener("resize", updateCue);
    };
  }, []);

  const handleClick = () => {
    if (isAtFooter) {
      scrollToElement(document.getElementById("top"));
      return;
    }

    const currentY = window.scrollY + 24;
    const nextTarget = scrollTargets
      .map(getScrollTarget)
      .find(({ element, offset }) => element && element.getBoundingClientRect().top + window.scrollY + offset > currentY);

    if (nextTarget) {
      scrollToElement(nextTarget.element, nextTarget.offset);
      return;
    }

    scrollToElement(document.getElementById("top"));
  };

  return (
    <button
      className={`scrollCue ${isAtFooter ? "isAtFooter" : ""}`}
      type="button"
      aria-label={isAtFooter ? "TOPへ戻る" : "次の場所へ進む"}
      onClick={handleClick}
    >
      <span aria-hidden="true" />
    </button>
  );
}

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [visitCount] = useState(nextVisitorCount);
  const isKiriban = isKiribanCount(visitCount);

  return (
    <main>
      <ResetScrollOnReload />
      <CursorSparkles />
      <ScrollCue />
      <header
        className="hero portalScreen"
        id="top"
        style={{
          backgroundImage: `
            linear-gradient(90deg, rgba(5, 12, 24, 0.82) 0%, rgba(5, 12, 24, 0.58) 44%, rgba(5, 12, 24, 0.28) 100%),
            linear-gradient(180deg, rgba(5, 12, 24, 0.2), rgba(5, 12, 24, 0.78)),
            url("${imagePath("g-and-t-studio-hero.png")}")
          `,
        }}
      >
        <div className={`navShell ${isMenuOpen ? "isOpen" : ""}`}>
          <button
            className="menuToggle"
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="main-navigation"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            <span className="menuBars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>Menu</span>
          </button>
          <nav className="nav" id="main-navigation" aria-label="主要ナビゲーション">
            {navLinks.map(([label, href]) => (
              <a href={href} key={label} onClick={() => setIsMenuOpen(false)}>
                {label}
              </a>
            ))}
          </nav>
        </div>
        <span className="botanicalFrame botanicalFrameTop" aria-hidden="true" />
        <span className="botanicalFrame botanicalFrameBottom" aria-hidden="true" />
        <section className="heroInner portalTitle">
          <h1 className="studioLogo" aria-label="G&T Creative Portal">
            <a href="#top" aria-label="G&T Studio トップへ戻る">
              <span>G&amp;T</span>
            </a>
          </h1>
          <p className="portalSubtitle">-Creative Portal-</p>
          <span className="ornamentalDivider" aria-hidden="true" />
          <section className="visitorCounter mobileHeroCounter" aria-label="訪問者カウンター">
            <span className="counterLabel">この端末で訪れた回数</span>
            <span className="counterDigits" aria-live="polite">
              {String(visitCount).padStart(6, "0")}
            </span>
            {isKiriban && <span className="counterMilestone">KIRIBAN {String(visitCount).padStart(6, "0")}! 森の灯りが揺れました</span>}
          </section>
        </section>

        <section className="section updates portalNews" id="updates">
          <h2>最近灯った灯り</h2>
          <div className="updateList">
            {updates.map((text) => (
              <article key={text}>
                <Sparkles size={18} />
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section chapterDeck" id="chapters">
          <div className="sectionHeader lanternDeskHeader">
            <section className="visitorCounter portalCounter" aria-label="訪問者カウンター">
              <span className="counterLabel">この端末で訪れた回数</span>
              <span className="counterDigits" aria-live="polite">
                {String(visitCount).padStart(6, "0")}
              </span>
              {isKiriban && <span className="counterMilestone">KIRIBAN {String(visitCount).padStart(6, "0")}! 森の灯りが揺れました</span>}
            </section>
            <span className="scrollStop scrollStopLanterns" id="stop-lanterns" aria-hidden="true" />
            <p className="eyebrow portalDeskLabel">lantern desk</p>
            <p className="portalTagline">旅に出る前に、お好きな灯りをひとつ。</p>
            <h2>灯りを選ぶ</h2>
          </div>
          <div className="chapterGrid">
            {chapters.map((chapter) => {
              const Icon = chapter.icon;
              return (
                <a
                  className={`chapterCard chapter-${chapter.variant} ${chapter.featured ? "featured" : ""}`}
                  href={chapter.href}
                  key={chapter.title}
                >
                  <div>
                    {chapter.updated && <span className="chapterUpdateBadge">NEW</span>}
                    <span className="chapterLantern" aria-hidden="true">
                      <span />
                    </span>
                    <span className="chapterBookmark" aria-hidden="true" />
                    <span className="chapterStatus">{statusLabels[chapter.status] || chapter.status}</span>
                    <h3>
                      {chapter.title}
                      <Icon size={16} />
                    </h3>
                    <p className="kana">{chapter.kana}</p>
                    <small>
                      {chapter.action} <ExternalLink size={14} />
                    </small>
                  </div>
                </a>
              );
            })}
          </div>
        </section>

        <section className="section socials portalSocials" id="socials">
          <div>
            <p className="eyebrow">connect</p>
          </div>
          <div className="socialLinks">
            {socials.map(([label, href]) => (
              <a href={href} key={label} aria-label={label}>
                {label === "Instagram" && <Instagram size={20} />}
                {label === "Facebook" && <Facebook size={20} />}
                {label === "YouTube" && <Youtube size={20} />}
                {label === "note" && <Feather size={20} />}
                {label === "X" && <span className="socialGlyph socialGlyphX" aria-hidden="true" />}
              </a>
            ))}
          </div>
        </section>

        <footer className="siteFooter portalFooter" id="footer">
          <div>
            <Camera size={18} />
            <a className="footerBrand" href="#top">G&amp;T</a>
            <span>Stories, sound, AI, and handmade light.</span>
          </div>
          <p className="footerMemo">いつでも、ここに戻ってこられます。</p>
          <nav aria-label="フッターリンク">
            <a href="#chapters">Chapters</a>
            <a href={worldTreeUrl}>World Tree Forest Cafe</a>
            <a className="footerActivityLink" href="https://note.com/kon_0320">note</a>
            <a className="footerActivityLink" href="https://www.patreon.com/cw/GTStudio8">Patreonで活動を見る</a>
            <a href="#socials">SNS</a>
          </nav>
          <small>© 2026 G&T Studio. All stories are lovingly in progress.</small>
        </footer>
      </header>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);

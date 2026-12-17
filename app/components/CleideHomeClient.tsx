"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import Image from "next/image";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

import QuoteModal from "./QuoteModal";
import SiteFooter from "./SiteFooter";
import StatsBand, { type Numero } from "./StatsBand";

export type Avaliacao = { nome: string; cor: string; quando: string; texto: string };
export type ServicoCard = { titulo: string; legenda: string; imagem: string; alt: string };

type Props = {
  whatsappNumber: string;
  instagramUrl: string;
  mapsUrl: string;
  avaliacoes: Avaliacao[];
  servicos: ServicoCard[];
  numeros: Numero[];
};

// Foto da hero (horizontal); o enquadramento por tela fica no CSS (.walk-chair-img).
const CHAIR_IMAGE = "/assets/hero-salao.jpg";
const STORY_IMAGE = "/assets/historia-cleide.jpg";

const RECIBOS = [
  {
    categoria: "Corte & Tratamento",
    itens: ["Corte Feminino", "Escova Modelada", "Hidratação Profunda", "Reconstrução", "Cronograma Capilar"],
    rodape: ["AVALIAÇÃO", "No salão"],
  },
  {
    categoria: "Mechas & Cor",
    itens: ["Mechas e Finalização", "Loiro Iluminado", "Morena Iluminada", "Coloração Global", "Retoque de Raiz"],
    rodape: ["AVALIAÇÃO", "Personalizada"],
  },
  {
    categoria: "Penteados & Beleza",
    itens: ["Penteados Sociais", "Noivas e Madrinhas", "Maquiagem Social", "Sobrancelhas", "Manicure & Pedicure"],
    rodape: ["ORÇAMENTO", "Sob medida"],
  },
];
const PRINT_OFFSETS = [0, 0.04, 0.12];
const TECLAS = ["7", "8", "9", "C", "4", "5", "6", "+", "1", "2", "3", "="];

const MENU = [
  { label: "História", alvo: "story" },
  { label: "Serviços", alvo: "services" },
  { label: "Depoimentos", alvo: "testimonials" },
  { label: "Valores", alvo: "prices" },
] as const;
type Alvo = (typeof MENU)[number]["alvo"];

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;
const scrollEase = (t: number) => 1 - (1 - t) ** 4;

function GoogleG() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="t-g">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5Z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7Z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44Z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5Z" />
    </svg>
  );
}

const MENSAGEM_WHATSAPP = "Olá! Encontrei o Cleide Beauty Salão pelo site e gostaria de agendar um horário.";

export default function CleideHomeClient({ whatsappNumber, instagramUrl, mapsUrl, avaliacoes, servicos, numeros }: Props) {
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(MENSAGEM_WHATSAPP)}`;
  const [menuOpen, setMenuOpen] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const [quoteKey, setQuoteKey] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLAnchorElement>(null);
  const sheetRef = useRef<HTMLElement>(null);
  const pricesRef = useRef<HTMLElement>(null);
  const lenisRef = useRef<Lenis | null>(null);
  const targetsRef = useRef<(alvo: Alvo) => number>(() => 0);

  const scrollToAlvo = useCallback((alvo: Alvo) => {
    const y = targetsRef.current(alvo);
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.start();
      lenis.scrollTo(y, { duration: 2.2, easing: scrollEase, force: true });
    } else {
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }, []);

  const onAnchor = (alvo: Alvo) => (e: MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToAlvo(alvo);
  };

  // ---------------------------------------------------------------
  // Loop único: Lenis + estados ligados à rolagem
  // ---------------------------------------------------------------
  useEffect(() => {
    const root = rootRef.current!;
    const nav = navRef.current!;
    const sheet = sheetRef.current!;
    const prices = pricesRef.current!;

    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, autoRaf: false });
    lenisRef.current = lenis;

    const cards = Array.from(root.querySelectorAll<HTMLElement>("[data-card]")).map((el, i) => ({
      el,
      img: el.querySelector<HTMLElement>("[data-card-img]")!,
      frame: el.querySelector<HTMLElement>("[data-card-frame]")!,
      i,
      top: 0,
      h: 0,
    }));
    const cols = Array.from(root.querySelectorAll<HTMLElement>("[data-col]")).map((el) => ({
      receipt: el.querySelector<HTMLElement>("[data-receipt]")!,
      lcd: el.querySelector<HTMLElement>("[data-lcd]")!,
      rows: Array.from(el.querySelectorAll<HTMLElement>("[data-row]")),
      foot: el.querySelector<HTMLElement>("[data-foot]")!,
      rowBottoms: [] as number[],
      footBottom: 0,
      height: 0,
      top: 0,
      text: "",
      print: -1,
    }));

    const S = {
      vw: 0,
      vh: 0,
      u: 1,
      sheetTop: 0,
      pricesTop: 0,
      mobile: false,
      twoCol: false,
      lastY: -1,
      dirty: true,
      light: false,
    };

    const docTop = (el: HTMLElement) => el.getBoundingClientRect().top + window.scrollY;

    function layout() {
      S.vw = window.innerWidth;
      S.vh = window.innerHeight;
      root.style.setProperty("--vh", `${S.vh / 100}px`);
      S.mobile = S.vw <= 767;
      S.twoCol = S.vw <= 1023;
      S.u = S.vw / (S.mobile ? 420 : S.twoCol ? 1000 : 1440);

      S.sheetTop = docTop(sheet);
      S.pricesTop = docTop(prices);

      for (const c of cards) {
        c.el.style.transform = "none";
        c.top = docTop(c.el);
        c.h = c.frame.offsetHeight;
      }
      for (const c of cols) {
        c.receipt.style.clipPath = "none";
        c.receipt.style.transform = "none";
        c.top = docTop(c.receipt);
        c.height = c.receipt.offsetHeight;
        c.rowBottoms = c.rows.map((r) => r.offsetTop + r.offsetHeight);
        c.footBottom = c.foot.offsetTop + c.foot.offsetHeight;
        c.print = -1;
      }
      S.dirty = true;
    }

    function setLcd(c: (typeof cols)[number], visible: number) {
      let text: string;
      if (visible >= c.footBottom - 0.5) text = "SOB CONSULTA";
      else {
        const n = c.rowBottoms.filter((b) => b <= visible + 0.5).length;
        text = `${String(n).padStart(2, "0")} ${n === 1 ? "SERVIÇO" : "SERVIÇOS"}`;
      }
      if (text !== c.text) {
        c.text = text;
        c.lcd.textContent = text;
      }
    }

    function frame(time: number) {
      lenis.raf(time);
      const y = window.scrollY;
      if (y === S.lastY && !S.dirty) {
        raf = requestAnimationFrame(frame);
        return;
      }
      S.lastY = y;
      const { vh, u } = S;
      const light = S.sheetTop - y <= 40;
      if (light !== S.light) {
        S.light = light;
        nav.classList.toggle("is-light", light);
      }

      // Cards de serviço: subida escalonada + paralaxe da foto
      for (const c of cards) {
        const top = c.top - y;
        if (top > vh * 1.3 && !S.dirty) continue;
        const stagger = S.twoCol ? (c.i % 2) * 0.08 : c.i * 0.07;
        const q = clamp((vh - top) / (vh * 0.6) - stagger);
        c.el.style.transform = `translate3d(0, ${((1 - easeOutCubic(q)) * 160 * u).toFixed(2)}px, 0)`;
        const k = clamp((vh - top) / (vh + c.h));
        c.img.style.transform = `translate3d(0, calc(-50% + ${((0.5 - k) * 0.1 * c.h).toFixed(2)}px), 0) scale(1.08)`;
      }

      // Recibos: impressão na rolagem
      for (let i = 0; i < cols.length; i++) {
        const c = cols[i];
        const pr = S.mobile
          ? clamp((0.92 * vh - (c.top - y)) / (0.55 * vh))
          : clamp(((y - S.pricesTop) / (0.75 * vh) - PRINT_OFFSETS[i]) / 0.88);
        if (pr === c.print) continue;
        c.print = pr;
        c.receipt.style.clipPath = `inset(0 0 ${((1 - pr) * 100).toFixed(3)}% 0)`;
        c.receipt.style.transform = `translate3d(0, ${(-8 * (1 - pr)).toFixed(2)}px, 0)`;
        setLcd(c, pr * c.height);
      }

      S.dirty = false;
      raf = requestAnimationFrame(frame);
    }

    targetsRef.current = (alvo) => {
      const navH = nav.offsetHeight;
      if (alvo === "prices") {
        return S.mobile ? S.pricesTop - navH : S.pricesTop + 0.75 * S.vh;
      }
      const el = document.getElementById(alvo);
      if (!el) return 0;
      return alvo === "story" ? docTop(el) : docTop(el) - navH;
    };

    layout();
    let raf = requestAnimationFrame(frame);

    document.fonts?.ready.then(() => {
      layout();
    });

    let lastW = window.innerWidth;
    let lastH = window.innerHeight;
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (w !== lastW || Math.abs(h - lastH) > 120) {
        lastW = w;
        lastH = h;
        layout();
      }
    };
    window.addEventListener("resize", onResize);

    // Revelações e Ken Burns só enquanto visível
    root.classList.add("js-ready");
    const reveal = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-revealed");
            reveal.unobserve(e.target);
          }
        }
      },
      { threshold: 0.2 }
    );
    root.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

    const kenBurns = new IntersectionObserver((entries) => {
      for (const e of entries) e.target.classList.toggle("is-visible", e.isIntersecting);
    });
    root.querySelectorAll("[data-kenburns]").forEach((el) => kenBurns.observe(el));

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      reveal.disconnect();
      kenBurns.disconnect();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Menu e modal pausam a rolagem; Escape fecha
  useEffect(() => {
    const lenis = lenisRef.current;
    if (menuOpen || quoteOpen) lenis?.stop();
    else lenis?.start();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      setQuoteOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, quoteOpen]);

  const irAoTopo = (e: MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    lenisRef.current?.scrollTo(0, { duration: 2.2, easing: scrollEase, force: true });
  };

  const abrirOrcamento = () => {
    setMenuOpen(false);
    setQuoteKey((k) => k + 1);
    setQuoteOpen(true);
  };

  return (
    <div className="cb" ref={rootRef}>
      <header ref={navRef} className={`nav${menuOpen ? " is-menu" : ""}`}>
        <button
          type="button"
          className={`burger intro${menuOpen ? " is-open" : ""}`}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="menu-overlay"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
        <a href="#prices" className="nav-link intro intro-2" onClick={onAnchor("prices")}>
          AGENDAR
        </a>
        <a
          ref={wordmarkRef}
          href="#"
          className="wordmark"
          onClick={irAoTopo}
        >
          CLEIDE BEAUTY
        </a>
      </header>

      <div id="menu-overlay" className={`menu${menuOpen ? " is-open" : ""}`} aria-hidden={!menuOpen} inert={!menuOpen}>
        <nav aria-label="Seções">
          {MENU.map((m, i) => (
            <a key={m.alvo} href={`#${m.alvo}`} style={{ transitionDelay: menuOpen ? `${0.25 + i * 0.06}s` : "0s" }} onClick={onAnchor(m.alvo)}>
              {m.label}
            </a>
          ))}
        </nav>
      </div>

      {/* HERO: caminhada até a cadeira */}
      <section className="walk" aria-label="Entrada do Cleide Beauty Salão">
        <div className="walk-stage at-chair">
          <div className="walk-chair">
            <div
              className="walk-chair-img"
              role="img"
              aria-label="Interior do Cleide Beauty Salão com cadeiras, espelhos iluminados e bancada"
              style={{ backgroundImage: `url(${CHAIR_IMAGE})` }}
            />
          </div>
          <div className="walk-shade" />

          <div className="walk-payoff">
            <h1 className="payoff-brand intro">
              CLEIDE BEAUTY SALÃO
              <span className="sr-only"> — salão de beleza feminino em Guarulhos</span>
            </h1>
            <p className="payoff-line intro intro-2">Sua cadeira está pronta.</p>
            <div className="payoff-btns intro intro-3">
              <button type="button" className="btn btn-brass" onClick={abrirOrcamento}>
                AGENDAR HORÁRIO
              </button>
              <a href="#prices" className="btn btn-ghost" onClick={onAnchor("prices")}>
                VER VALORES
              </a>
              <a href="#story" className="btn btn-ghost" onClick={onAnchor("story")}>
                NOSSA HISTÓRIA
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FOLHA MARFIM */}
      <main className="sheet" ref={sheetRef}>
        <section id="story" className="story">
          <div className="story-text">
            <p className="label" data-reveal>Nossa história</p>
            <h2 className="story-title" data-reveal>
              20 anos,
              <br />
              feitos
              <br />
              à mão.
            </h2>
            <p className="story-body" data-reveal>
              Desde 2004, o Cleide Beauty é a casa da beleza feminina — cortes de caimento perfeito, iluminação sob
              medida e cuidado atento em cada detalhe. Construído sobre técnica, acolhimento e tradição moderna,
              mantemos tudo essencial: um atendimento impecável, feito com calma.
            </p>
            <div data-reveal>
              <button type="button" className="btn btn-dark story-btn" onClick={abrirOrcamento}>
                AGENDAR HORÁRIO
              </button>
            </div>
          </div>
          <div className="story-card" data-kenburns>
            <Image
              src={STORY_IMAGE}
              alt="Cleide escovando e modelando o cabelo de uma cliente na cadeira do salão"
              fill
              sizes="(max-width: 767px) 100vw, 45vw"
              className="story-img"
            />
          </div>
        </section>

        <StatsBand numeros={numeros} />

        <section id="services" className="services" aria-label="Serviços">
          {servicos.map((s) => (
            <article key={s.titulo} className="card" data-card>
              <div className="card-frame" data-card-frame>
                <div className="card-img" data-card-img>
                  <Image src={s.imagem} alt={s.alt} fill sizes="(max-width: 1023px) 50vw, 25vw" />
                </div>
              </div>
              <h3 className="card-title">{s.titulo}</h3>
              <p className="card-caption">{s.legenda}</p>
            </article>
          ))}
        </section>

        <section id="testimonials" className="testimonials">
          <p className="label" data-reveal>Depoimentos</p>
          <h2 className="section-title" data-reveal>QUEM SENTA AQUI, VOLTA.</h2>
          <div className="t-grid">
            {avaliacoes.map((a) => (
              <figure key={a.nome} className="t-card" data-reveal>
                <figcaption className="t-head">
                  <span className="t-avatar" style={{ background: a.cor }} aria-hidden="true">
                    {a.nome[0]}
                  </span>
                  <span className="t-who">
                    <span className="t-name">{a.nome}</span>
                    <span className="t-when">{a.quando}</span>
                  </span>
                  <GoogleG />
                </figcaption>
                <div className="t-stars" role="img" aria-label="5 de 5 estrelas">
                  {Array.from({ length: 5 }, (_, i) => (
                    <svg key={i} viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95L12 2.5Z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="t-text">{a.texto}</blockquote>
              </figure>
            ))}
          </div>
          <a className="t-more" href={mapsUrl} target="_blank" rel="noopener noreferrer">
            Ver todas as avaliações no Google
          </a>
        </section>

        <section id="prices" className="prices" ref={pricesRef} aria-labelledby="prices-title">
          <div className="prices-inner">
            <div className="prices-head">
              <h2 id="prices-title" className="section-title prices-title">
                CONSULTAR VALORES.
              </h2>
              <button type="button" className="btn btn-dark" onClick={abrirOrcamento}>
                SOLICITAR ORÇAMENTO
              </button>
            </div>
            <div className="prices-cols">
              {RECIBOS.map((r) => (
                <div className="price-col" data-col key={r.categoria}>
                  <div className="calc">
                    <div className="calc-lcd" aria-hidden="true">
                      <span data-lcd>00 SERVIÇOS</span>
                    </div>
                    <div className="calc-keys">
                      {TECLAS.map((k) => (
                        <span key={k} className="key" aria-hidden="true">
                          {k}
                        </span>
                      ))}
                      <button
                        type="button"
                        className="key key-tall"
                        aria-label={`Solicitar orçamento de ${r.categoria}`}
                        onClick={abrirOrcamento}
                      >
                        VER
                      </button>
                    </div>
                    <div className="calc-slot" />
                  </div>
                  <div className="receipt" data-receipt>
                    <div className="r-head">
                      <strong>CLEIDE BEAUTY</strong>
                      <span>{r.categoria.toUpperCase()}</span>
                    </div>
                    <ul className="r-rows">
                      {r.itens.map((item) => (
                        <li key={item} data-row>
                          <span>{item}</span>
                          <span>Sob consulta</span>
                        </li>
                      ))}
                    </ul>
                    <div className="r-foot" data-foot>
                      <span>{r.rodape[0]}</span>
                      <span>— {r.rodape[1]}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        whatsappUrl={whatsappUrl}
        instagramUrl={instagramUrl}
        mapsUrl={mapsUrl}
        onNavigate={onAnchor}
        onTopo={irAoTopo}
      />

      <QuoteModal key={quoteKey} open={quoteOpen} onClose={() => setQuoteOpen(false)} whatsappNumber={whatsappNumber} />
    </div>
  );
}

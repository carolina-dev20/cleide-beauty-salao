"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Quote } from "lucide-react";
import { EDITORIAL_EASE, VIEWPORT_ONCE } from "./MotionPrimitives";

export type Depoimento = {
  nome: string;
  estrelas: number;
  texto: string;
  quando?: string;
};

export type NotaGoogle = {
  media: string;
  total: number;
  // Quantidade de avaliações por nota, de 5 a 1 estrelas (opcional).
  distribuicao?: [number, number, number, number, number];
};

type Props = {
  depoimentos: Depoimento[];
  notaGoogle: NotaGoogle | null;
  verTodasUrl: string;
  avaliarUrl?: string | null;
};

const LIMITE_TEXTO = 140;

const coresAvatar = ["#8D6E63", "#7E57C2", "#80664F", "#5C7A6B", "#B5838D"];

function GoogleIcon({ size = 22 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" className="shrink-0">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5Z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7Z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A11.9 11.9 0 0 1 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44Z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5Z" />
    </svg>
  );
}

function Estrelas({ quantidade, tamanho = 16 }: { quantidade: number; tamanho?: number }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`${quantidade} de 5 estrelas`}>
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          width={tamanho}
          height={tamanho}
          viewBox="0 0 24 24"
          fill={i < quantidade ? "#FBBC04" : "#E3DED8"}
          aria-hidden="true"
        >
          <path d="M12 2.5l2.94 5.96 6.56.95-4.75 4.63 1.12 6.54L12 17.5l-5.87 3.08 1.12-6.54L2.5 9.41l6.56-.95L12 2.5Z" />
        </svg>
      ))}
    </div>
  );
}

function Seta({ direcao }: { direcao: "esquerda" | "direita" }) {
  return (
    <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={direcao === "esquerda" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"} />
    </svg>
  );
}

function SetaDiagonal({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

function CartaoDepoimento({ depoimento, index }: { depoimento: Depoimento; index: number }) {
  const [aberto, setAberto] = useState(false);
  const longo = depoimento.texto.length > LIMITE_TEXTO;
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.figure
      initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.65,
        delay: Math.min(index * 0.08, 0.3),
        ease: EDITORIAL_EASE,
      }}
      className="group relative flex h-full flex-col rounded-3xl border border-[#ECE4DA] bg-white p-7 shadow-[0_12px_34px_rgba(28,28,28,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D3C2B0] hover:shadow-[0_20px_44px_rgba(40,28,18,0.09)]"
    >
      <figcaption className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-xl text-white shadow-sm"
          style={{ backgroundColor: coresAvatar[index % coresAvatar.length] }}
        >
          {depoimento.nome.charAt(0).toUpperCase()}
        </span>

        <span className="min-w-0 flex-1">
          <span className="block truncate font-semibold text-[#1C1C1C]">
            {depoimento.nome}
          </span>
          {depoimento.quando && (
            <span className="block text-sm text-[#8A8178]">
              {depoimento.quando}
            </span>
          )}
        </span>

        <GoogleIcon />
      </figcaption>

      <div className="mt-5 flex items-center justify-between">
        <Estrelas quantidade={depoimento.estrelas} />
        <Quote
          size={18}
          strokeWidth={1.4}
          aria-hidden="true"
          className="text-[#D8CCC0] transition-colors duration-300 group-hover:text-[#B59B80]"
        />
      </div>

      <blockquote
        className={`mt-5 whitespace-pre-line text-[15px] leading-7 text-[#3A3532] ${
          longo && !aberto ? "line-clamp-5" : ""
        }`}
      >
        {depoimento.texto}
      </blockquote>

      {longo && (
        <button
          type="button"
          onClick={() => setAberto((v) => !v)}
          aria-expanded={aberto}
          className="mt-auto self-start pt-4 text-sm font-medium text-[#80664F] transition-colors hover:text-[#5F4733] hover:underline"
        >
          {aberto ? "Ver menos" : "Ver mais"}
        </button>
      )}
    </motion.figure>
  );
}

export default function Depoimentos({
  depoimentos,
  notaGoogle,
  verTodasUrl,
  avaliarUrl,
}: Props) {
  const trilhoRef = useRef<HTMLDivElement>(null);
  const [podeVoltar, setPodeVoltar] = useState(false);
  const [podeAvancar, setPodeAvancar] = useState(false);

  const atualizarSetas = useCallback(() => {
    const el = trilhoRef.current;
    if (!el) return;
    setPodeVoltar(el.scrollLeft > 4);
    setPodeAvancar(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    atualizarSetas();
    window.addEventListener("resize", atualizarSetas);
    return () => window.removeEventListener("resize", atualizarSetas);
  }, [atualizarSetas]);

  function rolar(direcao: 1 | -1) {
    const el = trilhoRef.current;
    if (!el) return;
    const cartao = el.querySelector<HTMLElement>("[data-cartao]");
    const passo = cartao ? cartao.offsetWidth + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: passo * direcao, behavior: "smooth" });
  }

  const totalDistribuicao =
    notaGoogle?.distribuicao?.reduce((a, b) => a + b, 0) ?? 0;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)]">
      {/* RESUMO */}
      <div className="flex flex-col rounded-3xl border border-[#ECE4DA] bg-white p-8 shadow-[0_12px_34px_rgba(28,28,28,0.05)]">
        <div className="flex items-center gap-3 border-b border-[#ECE6DF] pb-6">
          <GoogleIcon size={24} />
          <span className="font-medium text-[#3A3532]">
            Avaliações do Google
          </span>
        </div>

        {notaGoogle ? (
          <div className="mt-7 flex items-center gap-6">
            <div>
              <p className="text-7xl font-semibold leading-none tracking-tight text-[#1C1C1C]">
                {notaGoogle.media}
              </p>
              <div className="mt-3">
                <Estrelas
                  quantidade={Math.round(
                    parseFloat(notaGoogle.media.replace(",", "."))
                  )}
                  tamanho={18}
                />
              </div>
              <p className="mt-3 text-sm text-[#6F6760]">
                {notaGoogle.total} avaliações
              </p>
            </div>

            {notaGoogle.distribuicao && totalDistribuicao > 0 && (
              <div className="flex-1 space-y-2" aria-hidden="true">
                {notaGoogle.distribuicao.map((qtd, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 text-xs text-[#6F6760]"
                  >
                    <span className="w-2">{5 - i}</span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#ECE6DF]">
                      <span
                        className="block h-full rounded-full bg-[#FBBC04]"
                        style={{ width: `${(qtd / totalDistribuicao) * 100}%` }}
                      />
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="mt-7 space-y-3">
            <Estrelas quantidade={5} tamanho={18} />
            <p className="font-editorial text-2xl italic text-[#1C1C1C]">
              Experiência avaliada por clientes reais no Google.
            </p>
            <p className="text-sm leading-6 text-[#6F6760]">
              Confira os relatos de quem já viveu um atendimento no Cleide
              Beauty Salão.
            </p>
          </div>
        )}

        <div className="mt-8 flex flex-col items-start gap-5 lg:mt-auto lg:pt-8">
          <a
            href={verTodasUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-4 rounded-full bg-[#1C1C1C] py-2 pl-6 pr-2 text-sm font-medium text-white transition-all duration-300 hover:bg-[#80664F]"
          >
            <span>Ver todas as avaliações</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1C1C1C] transition-transform duration-300 group-hover:rotate-12">
              <SetaDiagonal />
            </span>
          </a>

          {avaliarUrl && (
            <a
              href={avaliarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium text-[#80664F] hover:underline"
            >
              Deixar uma avaliação
              <SetaDiagonal size={14} />
            </a>
          )}
        </div>
      </div>

      {/* CARROSSEL */}
      <div className="min-w-0">
        <div
          ref={trilhoRef}
          onScroll={atualizarSetas}
          className="-my-4 flex snap-x snap-mandatory gap-5 overflow-x-auto py-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          aria-label="Avaliações de clientes"
          role="region"
          tabIndex={0}
        >
          {depoimentos.map((depoimento, index) => (
            <div
              key={`${depoimento.nome}-${index}`}
              data-cartao
              className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-10px)] xl:w-[calc(33.333%-14px)]"
            >
              <CartaoDepoimento depoimento={depoimento} index={index} />
            </div>
          ))}
        </div>

        {(podeVoltar || podeAvancar) && (
          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => rolar(-1)}
              disabled={!podeVoltar}
              aria-label="Avaliações anteriores"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E3DED8] bg-white text-[#1C1C1C] transition-all duration-200 hover:-translate-x-0.5 hover:border-[#1C1C1C] disabled:translate-x-0 disabled:cursor-default disabled:bg-transparent disabled:text-[#C9C2BA] disabled:hover:border-[#E3DED8]"
            >
              <Seta direcao="esquerda" />
            </button>
            <button
              type="button"
              onClick={() => rolar(1)}
              disabled={!podeAvancar}
              aria-label="Próximas avaliações"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E3DED8] bg-white text-[#1C1C1C] transition-all duration-200 hover:translate-x-0.5 hover:border-[#1C1C1C] disabled:translate-x-0 disabled:cursor-default disabled:bg-transparent disabled:text-[#C9C2BA] disabled:hover:border-[#E3DED8]"
            >
              <Seta direcao="direita" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

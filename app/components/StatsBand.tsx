"use client";

import { useEffect, useRef } from "react";

export type Numero = {
  valor: number;
  prefixo?: string;
  sufixo?: string;
  rotulo: string;
  /** true para anos (2004 em vez de 2.004) */
  semSeparador?: boolean;
};

const DURACAO = 1800;
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

function formatar(n: number, semSeparador?: boolean) {
  return semSeparador ? String(n) : n.toLocaleString("pt-BR");
}

// Faixa de números: contam do zero ao valor quando entram na tela.
// O HTML do servidor já traz os valores finais (bom para o Google e sem JS).
export default function StatsBand({ numeros }: { numeros: Numero[] }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const spans = Array.from(root.querySelectorAll<HTMLElement>("[data-count]"));
    const reduz = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduz) {
      root.classList.add("is-in");
      return;
    }

    // Começa do zero (ou do ano − 30, para datas) enquanto não aparece
    const inicio = (i: number) => (numeros[i].semSeparador ? numeros[i].valor - 30 : 0);
    spans.forEach((s, i) => (s.textContent = formatar(inicio(i), numeros[i].semSeparador)));

    let raf = 0;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        root.classList.add("is-in");
        const t0 = performance.now();
        const tick = (now: number) => {
          let ativo = false;
          spans.forEach((s, i) => {
            const atraso = i * 140;
            const t = Math.min(1, Math.max(0, (now - t0 - atraso) / DURACAO));
            if (t < 1) ativo = true;
            const a = inicio(i);
            const v = Math.round(a + (numeros[i].valor - a) * easeOutCubic(t));
            s.textContent = formatar(v, numeros[i].semSeparador);
          });
          if (ativo) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.35 }
    );
    io.observe(root);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [numeros]);

  return (
    <section ref={ref} className="stats" aria-label="O salão em números">
      {numeros.map((n, i) => (
        <div key={n.rotulo} className="stat" style={{ transitionDelay: `${i * 0.12}s` }}>
          <span className="stat-line" style={{ transitionDelay: `${i * 0.12}s` }} aria-hidden="true" />
          <p className="stat-num">
            {n.prefixo}
            <span data-count>{formatar(n.valor, n.semSeparador)}</span>
            {n.sufixo}
          </p>
          <p className="stat-label">{n.rotulo}</p>
        </div>
      ))}
    </section>
  );
}

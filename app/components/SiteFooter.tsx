"use client";

import type { MouseEvent } from "react";
import PrivacySettingsButton from "./PrivacySettingsButton";

type Alvo = "story" | "services" | "testimonials" | "prices";

type Props = {
  whatsappUrl: string;
  instagramUrl: string;
  mapsUrl: string;
  onNavigate: (alvo: Alvo) => (e: MouseEvent) => void;
  onTopo: (e: MouseEvent) => void;
};

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-1 -1 26 26" fill="currentColor" aria-hidden="true" className="shrink-0">
      {/* Ícone oficial do WhatsApp */}
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

function MapPinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

const NAVEGACAO: [string, Alvo][] = [
  ["Nossa história", "story"],
  ["Serviços", "services"],
  ["Depoimentos", "testimonials"],
  ["Valores", "prices"],
];

export default function SiteFooter({ whatsappUrl, instagramUrl, mapsUrl, onNavigate, onTopo }: Props) {
  return (
    <footer id="localizacao" className="bg-[#151515] px-8 pb-10 pt-20 text-[#F5F1EB] md:px-16 lg:px-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-14 border-b border-white/15 pb-20 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          <div>
            <p className="text-3xl font-light tracking-[0.25em]">CLEIDE</p>
            <p className="mt-2 text-[10px] tracking-[0.35em] text-[#B59B80]">BEAUTY SALÃO</p>
            <p className="mt-8 max-w-sm text-sm leading-7 text-white/50">
              Salão de beleza no Jardim São João, Guarulhos. Beleza, cuidado e experiência em cada detalhe.
            </p>
          </div>

          <div>
            <p className="mb-7 text-[10px] tracking-[0.25em] text-[#B59B80]">NAVEGAÇÃO</p>
            <nav className="flex flex-col items-start gap-4 text-sm text-white/70" aria-label="Rodapé">
              {NAVEGACAO.map(([label, alvo]) => (
                <a key={alvo} href={`#${alvo}`} onClick={onNavigate(alvo)} className="transition hover:text-white">
                  {label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <p className="mb-7 text-[10px] tracking-[0.25em] text-[#B59B80]">CONTATO</p>
            <div className="flex flex-col items-start gap-5 text-sm text-white/70">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-white">
                <WhatsAppIcon size={19} />
                WhatsApp
              </a>
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 transition hover:text-white">
                <InstagramIcon size={19} />
                Instagram
              </a>
              <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 transition hover:text-white">
                <span className="mt-[1px] shrink-0">
                  <MapPinIcon size={19} />
                </span>
                <address className="not-italic">
                  R. Caiçara, 257 - Jardim São João,
                  <br />
                  Guarulhos - SP, 07151-040
                </address>
              </a>
            </div>
          </div>

          <div>
            <p className="mb-7 text-[10px] tracking-[0.25em] text-[#B59B80]">HORÁRIO</p>
            <div className="text-sm text-white/70">
              {[
                ["Terça a sexta", "09h às 19h"],
                ["Sábado", "08h às 17h"],
                ["Domingo e segunda", "Fechado"],
              ].map(([dia, horario]) => (
                <div key={dia} className="flex items-center justify-between gap-4 border-b border-white/10 py-3 first:pt-0">
                  <span>{dia}</span>
                  <span className="shrink-0 text-white/45">{horario}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-white/45">Atendimento com horário agendado.</p>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block border-b border-[#B59B80] pb-2 text-[10px] tracking-[0.22em] text-[#B59B80] transition-opacity hover:opacity-60"
            >
              VER NO GOOGLE MAPS ↗
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-8 text-[10px] tracking-[0.12em] text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© 2026 CLEIDE BEAUTY SALÃO</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="/politica-de-privacidade" className="transition hover:text-[#B59B80]">
              POLÍTICA DE PRIVACIDADE
            </a>
            <div className="[&_button]:cursor-pointer [&_button]:text-[10px] [&_button]:tracking-[0.12em] [&_button]:text-white/40 [&_button]:no-underline [&_button:hover]:text-[#B59B80]">
              <PrivacySettingsButton />
            </div>
          </div>
          <a href="#" onClick={onTopo} className="transition hover:text-white">
            VOLTAR AO TOPO ↑
          </a>
        </div>

        <p className="mt-8 text-center text-[10px] tracking-[0.12em] text-white/30 md:text-left">
          SITE DESENVOLVIDO POR{" "}
          <a href="https://www.forxdigital.com.br" target="_blank" rel="noopener" className="text-white/50 transition hover:text-[#B59B80]">
            FORX DIGITAL ↗
          </a>
        </p>
      </div>
    </footer>
  );
}

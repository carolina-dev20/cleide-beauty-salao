
"use client";

import Image from "next/image";
import { useState } from "react";
import FadeIn from "./components/FadeIn";
import AgendamentoForm from "./components/AgendamentoForm";
import PrivacySettingsButton from "./components/PrivacySettingsButton";

// ==========================================
// LINKS DO SALÃO
// ==========================================

const whatsappUrl =
  "https://wa.me/5511937367090?text=Ol%C3%A1%21%20Encontrei%20o%20Cleide%20Beauty%20Sal%C3%A3o%20pelo%20site%20e%20gostaria%20de%20agendar%20um%20hor%C3%A1rio.";

const instagramUrl =
  "https://www.instagram.com/cleidebeautysalao/";

const mapsUrl =
  "https://maps.app.goo.gl/7xAtNkbc5DRCaQs3A";

// ==========================================
// DEPOIMENTOS DO GOOGLE
// ==========================================
// Copie avaliações REAIS do perfil do salão no Google, sem editar o texto.
// Use só o primeiro nome da cliente. Enquanto a lista estiver vazia,
// a seção de depoimentos não aparece no site.
//
// Exemplo de formato:
// { nome: "Maria", estrelas: 5, texto: "Texto da avaliação...", quando: "há 2 meses" },

const depoimentos: {
  nome: string;
  estrelas: number;
  texto: string;
  quando?: string;
}[] = [
  {
    nome: "Camila",
    estrelas: 5,
    texto: "Ótimo atendimento\nSuper recomendo",
    quando: "há 1 mês",
  },
  {
    nome: "Carina",
    estrelas: 5,
    texto: "Amei o resultado!",
    quando: "há 1 mês",
  },
  {
    nome: "Lívia",
    estrelas: 5,
    texto:
      "ótima cabeleireira, super atenciosa com tudo. Produtos de qualidade e muito cheirosos, indico muitooo💖",
    quando: "há 1 mês",
  },
  {
    nome: "Ramine",
    estrelas: 5,
    texto:
      "Ótima profissional, trabalha muito bem, ambiente confortável! Super recomendo... 💖👏🏽",
    quando: "há 1 mês",
  },
];

// Opcional: nota média e total de avaliações exibidos no Google.
// Deixe null para não mostrar.
const notaGoogle: { media: string; total: number } | null = null;

// ==========================================
// SERVIÇOS
// ==========================================

const servicos = [
  {
    numero: "01",
    titulo: "Cabelo",
    descricao:
      "Cortes, escova e finalizações para valorizar seu cabelo e seu estilo.",
  },
  {
    numero: "02",
    titulo: "Penteados",
    descricao:
      "Penteados para casamentos, formaturas, festas e ocasiões especiais, com acabamento que dura a noite toda.",
  },
  {
    numero: "03",
    titulo: "Design de sobrancelhas",
    descricao:
      "Design personalizado, feito de acordo com o formato do seu rosto, para harmonizar e valorizar seus traços.",
  },
  {
    numero: "04",
    titulo: "Tratamentos capilares",
    descricao:
      "Hidratação, reconstrução e nutrição para devolver brilho e saúde aos fios.",
  },
];

// ==========================================
// RESULTADOS
// ==========================================

const resultados = [
  {
    numero: "01",
    titulo: "Mechas e finalização",
    imagem: "/resultado-mechas.png",
    alt: "Mechas e finalização no Cleide Beauty Salão em Guarulhos",
  },
  {
    numero: "02",
    titulo: "Loiro iluminado",
    imagem: "/resultado-loiro.png",
    alt: "Loiro iluminado realizado no Cleide Beauty Salão",
  },
  {
    numero: "03",
    titulo: "Coloração",
    imagem: "/resultado-coloracao.png",
    alt: "Coloração capilar realizada no Cleide Beauty Salão",
  },
  {
    numero: "04",
    titulo: "Penteados",
    imagem: "/resultado-penteado.png",
    alt: "Penteado elaborado com coque e mechas iluminadas no Cleide Beauty Salão",
  },
];

// ==========================================
// ÍCONES
// ==========================================

function InstagramIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle
        cx="17.5"
        cy="6.5"
        r="0.8"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-1 -1 26 26"
      fill="currentColor"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Ícone oficial do WhatsApp */}
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

function MapPinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function Estrelas({ quantidade }: { quantidade: number }) {
  return (
    <div
      className="flex gap-1 text-[#B49A7A]"
      role="img"
      aria-label={`${quantidade} de 5 estrelas`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          width={14}
          height={14}
          viewBox="0 0 24 24"
          fill={i < quantidade ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
        >
          <path d="m12 3 2.75 5.57 6.15.9-4.45 4.33 1.05 6.12L12 17.03l-5.5 2.89 1.05-6.12L3.1 9.47l6.15-.9L12 3Z" />
        </svg>
      ))}
    </div>
  );
}

function MenuIcon({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

// ==========================================
// ANIMAÇÃO DO LOGOTIPO
// ==========================================

function LogoComFade({
  className,
  sizes,
  priority = false,
}: {
  className: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className={className}>
      <div className="logo-entrada relative h-full w-full">
        <Image
          src="/logo-cleide-transparente.png"
          alt=""
          fill
          priority={priority}
          sizes={sizes}
          className="object-contain"
        />
      </div>
    </div>
  );
}


export default function Home() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <main
      id="inicio"
      className="min-h-screen overflow-x-hidden bg-[#F3ECE4] text-[#1C1C1C]"
    >
      <style jsx global>{`
        @keyframes entradaLogoCleide {
          from {
            opacity: 0;
            transform: translateY(28px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .logo-entrada {
          animation: entradaLogoCleide 1.5s ease-out 0.2s both;
          will-change: opacity, transform;
        }

        @media (prefers-reduced-motion: reduce) {
          .logo-entrada {
            animation: none;
            will-change: auto;
          }
        }
      `}</style>

      {/* HEADER */}
      <header className="relative z-50 flex h-[88px] items-center justify-between border-b border-[#DCCFC2]/70 bg-[#F3ECE4]/95 px-6 backdrop-blur md:h-24 md:px-16 lg:px-24">
        <a href="#inicio" aria-label="Cleide Beauty Salão - Início">
          <p className="text-xl font-semibold tracking-[0.25em] md:text-2xl">
            CLEIDE
          </p>
          <p className="mt-1 text-[8px] tracking-[0.35em] text-[#8A6748] md:text-[9px]">
            BEAUTY SALÃO
          </p>
        </a>

        <nav
          className="hidden items-center gap-10 text-xs tracking-[0.18em] md:flex"
          aria-label="Navegação principal"
        >
          <a href="#servicos" className="transition-opacity hover:opacity-50">
            SERVIÇOS
          </a>
          <a href="#sobre" className="transition-opacity hover:opacity-50">
            SOBRE
          </a>
          <a href="#resultados" className="transition-opacity hover:opacity-50">
            RESULTADOS
          </a>
          <a href="#localizacao" className="transition-opacity hover:opacity-50">
            LOCALIZAÇÃO
          </a>
        </nav>

        <a
          href="#contato"
          className="hidden border border-[#8A6748] px-5 py-3 text-[10px] tracking-[0.18em] transition duration-300 hover:bg-[#8A6748] hover:text-white md:block"
        >
          AGENDAR
        </a>

        <button
          type="button"
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
          className="relative z-[70] flex h-10 w-10 items-center justify-center md:hidden"
        >
          {menuAberto ? <CloseIcon /> : <MenuIcon />}
        </button>

        {menuAberto && (
          <div className="fixed inset-0 z-[60] bg-[#F3ECE4] px-8 md:hidden">
            <div className="flex h-full flex-col justify-center">
              <p className="mb-8 text-[10px] tracking-[0.3em] text-[#8A6748]">
                MENU
              </p>

              <nav className="flex flex-col" aria-label="Navegação mobile">
                {[
                  { nome: "Serviços", href: "#servicos" },
                  { nome: "Sobre", href: "#sobre" },
                  { nome: "Resultados", href: "#resultados" },
                  { nome: "Localização", href: "#localizacao" },
                  { nome: "Agendamento", href: "#contato" },
                ].map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuAberto(false)}
                    className="border-b border-[#CFC7BE] py-5 text-3xl font-light"
                  >
                    {item.nome}
                  </a>
                ))}
              </nav>

              <a
                href="#contato"
                onClick={() => setMenuAberto(false)}
                className="mt-10 flex items-center justify-center gap-3 bg-[#8A6748] px-6 py-5 text-center text-xs tracking-[0.2em] text-white"
              >
                AGENDAR HORÁRIO
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden bg-[#F3ECE4]">
        <div className="mx-auto grid min-h-[680px] max-w-[1600px] lg:min-h-[720px] lg:grid-cols-[46%_54%]">
          <div className="relative z-10 flex items-center px-6 py-20 md:px-16 lg:px-20 lg:py-24 xl:px-24">
            <FadeIn className="w-full">
              <div className="mx-auto max-w-xl lg:mx-0">
                {/* H1 para SEO: diz ao Google o que é o site e onde fica */}
                <h1 className="mb-7 flex items-center gap-3 text-[10px] leading-5 tracking-[0.28em] text-[#8A6748] md:text-xs">
                  <span className="h-px w-10 shrink-0 bg-[#8A6748]" />
                  <span>SALÃO DE BELEZA EM GUARULHOS • JARDIM SÃO JOÃO</span>
                </h1>

                <p className="text-[44px] font-light leading-[1.02] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-[76px] xl:text-[84px]">
                  Sua beleza,
                  <br />
                  <span className="italic text-[#8A6748]">
                    nossa dedicação.
                  </span>
                </p>

                <p className="mt-8 max-w-lg text-base leading-8 text-[#62584F] md:text-lg">
                  Cabelos, penteados e sobrancelhas cuidados
                  para realçar o que você tem de mais especial.
                </p>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <a
                    href="#contato"
                    className="inline-flex min-h-14 items-center justify-center bg-[#8A6748] px-8 text-[11px] tracking-[0.16em] text-white transition duration-300 hover:bg-[#6F5037]"
                  >
                    AGENDAR HORÁRIO
                  </a>

                  <a
                    href="#servicos"
                    className="inline-flex min-h-14 items-center justify-center border border-[#A58B71] px-8 text-[11px] tracking-[0.16em] transition duration-300 hover:bg-[#8A6748] hover:text-white"
                  >
                    CONHECER SERVIÇOS
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* LOGO (desktop) */}
          <div className="relative hidden items-center justify-center lg:flex">
            <LogoComFade
              className="pointer-events-none relative h-[610px] w-[610px] opacity-20"
              sizes="610px"
              priority
            />
          </div>
        </div>

        {/* LOGO (mobile, ao fundo do texto) */}
        <LogoComFade
          className="pointer-events-none absolute left-1/2 top-[170px] h-[240px] w-[240px] -translate-x-1/2 opacity-[0.08] sm:h-[270px] sm:w-[270px] lg:hidden"
          sizes="270px"
          priority
        />

        <div className="border-y border-[#DCCFC2] bg-[#EFE5DA] px-6 md:px-16 lg:px-24">
          <div className="mx-auto grid max-w-7xl divide-y divide-[#DCCFC2] md:grid-cols-3 md:divide-x md:divide-y-0">
            {[
              ["01", "Produtos profissionais"],
              ["02", "Técnica e cuidado"],
              ["03", "Atendimento individual"],
            ].map(([numero, texto]) => (
              <div key={numero} className="flex items-center gap-4 py-5 md:justify-center md:px-6">
                <span className="text-[10px] text-[#A48160]">{numero}</span>
                <span className="text-xs tracking-[0.08em] text-[#544A41]">{texto}</span>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* SERVIÇOS */}
      <section
        id="servicos"
        className="bg-[#1C1C1C] px-8 py-24 text-[#F5F1EB] md:px-16 lg:px-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <div className="mb-20 grid gap-8 lg:grid-cols-2">
              <div>
                <p className="mb-6 text-xs tracking-[0.3em] text-[#B49A7A]">
                  01 / SERVIÇOS
                </p>
                <h2 className="text-5xl font-light leading-tight md:text-6xl">
                  Beleza e cuidado
                  <br />
                  <span className="italic">em Guarulhos.</span>
                </h2>
              </div>

              <div className="flex items-end">
                <p className="max-w-md text-sm leading-7 text-[#AAA39C]">
                  O Cleide Beauty Salão é o seu salão de beleza
                  no Jardim São João, em Guarulhos, com
                  atendimento individual para você sair com
                  o cabelo e o visual que combinam com o seu
                  estilo. Aqui, cada cliente é ouvido antes
                  de qualquer procedimento.
                </p>
              </div>
            </div>
          </FadeIn>

          <div className="border-t border-white/20">
            {servicos.map((servico, index) => (
              <FadeIn key={servico.numero} delay={index * 100}>
                <div className="grid gap-4 border-b border-white/20 py-8 md:grid-cols-[80px_1fr_1fr]">
                  <span className="text-xs text-[#B49A7A]">
                    {servico.numero}
                  </span>

                  <h3 className="text-2xl font-light md:text-3xl">
                    {servico.titulo}
                  </h3>

                  <p className="text-sm leading-6 text-[#AAA39C]">
                    {servico.descricao}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section
        id="sobre"
        className="bg-[#F5F1EB] px-6 py-24 text-[#1C1C1C] md:px-16 lg:px-24 lg:py-32"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
          <FadeIn>
            <div className="mx-auto w-full max-w-[430px] lg:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden bg-[#E9E1D8] lg:aspect-auto lg:h-[650px]">
                <Image
                  src="/salao-cleide.png"
                  alt="Interior do Cleide Beauty Salão em Guarulhos"
                  fill
                  sizes="(max-width: 1024px) 90vw, 50vw"
                  className="object-cover object-center transition-transform duration-1000 hover:scale-[1.02]"
                />
              </div>

              <p className="mt-4 text-[9px] tracking-[0.28em] text-[#A48160]">
                CLEIDE BEAUTY SALÃO • GUARULHOS
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={150}>
            <div className="lg:pl-8">
              <p className="mb-8 text-xs tracking-[0.3em] text-[#A48160]">
                02 / CLEIDE BEAUTY SALÃO
              </p>

              <h2 className="text-5xl font-light leading-[1.1] md:text-6xl">
                Seu salão no
                <br />
                <span className="italic">Jardim São João.</span>
              </h2>

              <p className="mt-10 max-w-lg text-base leading-8 text-[#69635D]">
                O Cleide Beauty Salão está localizado no
                Jardim São João, em Guarulhos, oferecendo
                serviços de beleza com atendimento personalizado
                e atenção aos detalhes.
              </p>

              <p className="mt-5 max-w-lg text-base leading-8 text-[#69635D]">
                Oferecemos corte feminino, coloração, escova,
                penteados para festas, design de sobrancelhas
                e tratamentos capilares como hidratação e
                reconstrução. Tudo com produtos profissionais
                e um ambiente confortável, pensado para
                você relaxar.
              </p>

              <div className="mt-12 flex gap-12 border-t border-[#CFC7BE] pt-8">
                <div>
                  <p className="text-3xl font-light">100%</p>
                  <p className="mt-2 text-[10px] tracking-[0.2em] text-[#8A7968]">
                    PERSONALIZADO
                  </p>
                </div>

                <div>
                  <MapPinIcon size={30} />
                  <p className="mt-2 text-[10px] tracking-[0.2em] text-[#8A7968]">
                    GUARULHOS
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* RESULTADOS */}
      <section
        id="resultados"
        className="bg-[#E9E1D8] px-6 py-24 text-[#1C1C1C] md:px-16 lg:px-24 lg:py-32"
      >
        <div className="mx-auto max-w-7xl">
          <FadeIn>
            <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
              <div>
                <p className="mb-6 text-xs tracking-[0.3em] text-[#A48160]">
                  03 / RESULTADOS
                </p>

                <h2 className="text-5xl font-light leading-[1.05] md:text-6xl">
                  Resultados que
                  <br />
                  <span className="italic">falam por si.</span>
                </h2>
              </div>

              <p className="max-w-sm text-sm leading-7 text-[#69635D]">
                Conheça alguns resultados realizados no
                Cleide Beauty Salão, com cuidado, técnica
                e atenção aos detalhes.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-2 gap-x-3 gap-y-10 sm:gap-x-5 md:grid-cols-4 md:gap-5">
            {resultados.map((resultado, index) => (
              <FadeIn key={resultado.numero} delay={index * 100}>
                <div className="group">
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#D7CBC0]">
                    <Image
                      src={resultado.imagem}
                      alt={resultado.alt}
                      fill
                      sizes="(max-width: 767px) 50vw, 25vw"
                      className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex items-start justify-between gap-2 pt-4">
                    <p className="text-xs leading-5 md:text-sm">
                      {resultado.titulo}
                    </p>
                    <span className="shrink-0 text-[10px] text-[#8A7968]">
                      {resultado.numero}
                    </span>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn>
            <div className="mt-16 flex justify-center md:mt-20">
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 border-b border-[#1C1C1C] pb-3 text-center text-[10px] tracking-[0.18em] transition-opacity hover:opacity-50 md:text-xs"
              >
                <InstagramIcon size={18} />
                VER MAIS RESULTADOS NO INSTAGRAM
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* DEPOIMENTOS (só aparece quando houver avaliações na lista) */}
      {depoimentos.length > 0 && (
        <section
          id="depoimentos"
          aria-labelledby="titulo-depoimentos"
          className="bg-[#1C1C1C] px-6 py-24 text-[#F5F1EB] md:px-16 lg:px-24 lg:py-32"
        >
          <div className="mx-auto max-w-7xl">
            <FadeIn>
              <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
                <div>
                  <p className="mb-6 text-xs tracking-[0.3em] text-[#B49A7A]">
                    DEPOIMENTOS
                  </p>

                  <h2
                    id="titulo-depoimentos"
                    className="text-5xl font-light leading-[1.05] md:text-6xl"
                  >
                    O que dizem
                    <br />
                    <span className="italic">nossas clientes.</span>
                  </h2>
                </div>

                {notaGoogle && (
                  <div className="flex items-end gap-4">
                    <p className="text-6xl font-light leading-none">
                      {notaGoogle.media}
                    </p>
                    <div className="pb-1">
                      <Estrelas quantidade={5} />
                      <p className="mt-2 text-[10px] tracking-[0.2em] text-[#AAA39C]">
                        {notaGoogle.total} AVALIAÇÕES NO GOOGLE
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </FadeIn>

            <div
              className={`grid gap-5 md:grid-cols-2 ${
                depoimentos.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
              }`}
            >
              {depoimentos.map((depoimento, index) => (
                <FadeIn key={`${depoimento.nome}-${index}`} delay={index * 100}>
                  <figure className="flex h-full flex-col border border-white/15 p-8 transition-colors duration-500 hover:border-[#B49A7A]/60">
                    <Estrelas quantidade={depoimento.estrelas} />

                    <blockquote className="mt-6 flex-1 whitespace-pre-line text-base leading-8 text-[#D9D2CA]">
                      <span
                        aria-hidden="true"
                        className="mb-2 block text-5xl italic leading-none text-[#B49A7A]"
                      >
                        “
                      </span>
                      {depoimento.texto}
                    </blockquote>

                    <figcaption className="mt-8 flex items-center justify-between border-t border-white/15 pt-5 text-xs tracking-[0.12em]">
                      <span>{depoimento.nome.toUpperCase()}</span>
                      {depoimento.quando && (
                        <span className="text-[#AAA39C]">
                          {depoimento.quando}
                        </span>
                      )}
                    </figcaption>
                  </figure>
                </FadeIn>
              ))}
            </div>

            <FadeIn>
              <div className="mt-16 flex justify-center">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-[#F5F1EB] pb-3 text-[10px] tracking-[0.18em] transition-opacity hover:opacity-50 md:text-xs"
                >
                  VER TODAS AS AVALIAÇÕES NO GOOGLE ↗
                </a>
              </div>
            </FadeIn>
          </div>
        </section>
      )}


      {/* AGENDAMENTO */}
      <section
        id="contato"
        aria-labelledby="titulo-agendamento"
        className="bg-[#B59B80] px-5 py-16 text-[#1C1C1C] sm:px-8 md:px-16 lg:px-24 lg:py-20"
      >
        <div className="mx-auto max-w-3xl">
          <FadeIn>
            <div className="mb-8 text-center md:mb-10">
              <p className="mb-5 text-[10px] tracking-[0.3em] md:text-xs">
                CLEIDE BEAUTY SALÃO • GUARULHOS
              </p>

              <h2
                id="titulo-agendamento"
                className="text-4xl font-light leading-tight sm:text-5xl"
              >
                Seu próximo{" "}
                <span className="italic">
                  momento de cuidado.
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#3E3127] md:text-base">
                Escolha seu serviço, informe a data desejada
                e solicite seu agendamento pelo WhatsApp.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <AgendamentoForm />
          </FadeIn>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer
        id="localizacao"
        className="bg-[#151515] px-8 pb-10 pt-20 text-[#F5F1EB] md:px-16 lg:px-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-14 border-b border-white/15 pb-20 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            <div>
              <p className="text-3xl font-light tracking-[0.25em]">
                CLEIDE
              </p>

              <p className="mt-2 text-[10px] tracking-[0.35em] text-[#B59B80]">
                BEAUTY SALÃO
              </p>

              <p className="mt-8 max-w-sm text-sm leading-7 text-white/50">
                Salão de beleza no Jardim São João,
                Guarulhos. Beleza, cuidado e experiência
                em cada detalhe.
              </p>
            </div>

            <div>
              <p className="mb-7 text-[10px] tracking-[0.25em] text-[#B59B80]">
                NAVEGAÇÃO
              </p>

              <nav className="flex flex-col items-start gap-4 text-sm text-white/70">
                <a href="#servicos" className="transition hover:text-white">
                  Serviços
                </a>
                <a href="#sobre" className="transition hover:text-white">
                  Sobre
                </a>
                <a href="#resultados" className="transition hover:text-white">
                  Resultados
                </a>
                <a href="#localizacao" className="transition hover:text-white">
                  Localização
                </a>
                <a href="#contato" className="transition hover:text-white">
                  Agendamento
                </a>
              </nav>
            </div>

            <div>
              <p className="mb-7 text-[10px] tracking-[0.25em] text-[#B59B80]">
                CONTATO
              </p>

              <div className="flex flex-col items-start gap-5 text-sm text-white/70">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition hover:text-white"
                >
                  <WhatsAppIcon size={19} />
                  WhatsApp
                </a>

                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition hover:text-white"
                >
                  <InstagramIcon size={19} />
                  Instagram
                </a>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 transition hover:text-white"
                >
                  <span className="mt-[1px] shrink-0">
                    <MapPinIcon size={19} />
                  </span>

                  <address className="not-italic">
                    R. Caiçara, 257 - Jardim São João,
                    Guarulhos - SP, 07151-040
                  </address>
                </a>
              </div>
            </div>

            {/* HORÁRIO (antes ficava na seção de localização) */}
            <div>
              <p className="mb-7 text-[10px] tracking-[0.25em] text-[#B59B80]">
                HORÁRIO
              </p>

              <div className="text-sm text-white/70">
                {[
                  ["Terça a sexta", "09h às 19h"],
                  ["Sábado", "08h às 17h"],
                  ["Domingo e segunda", "Fechado"],
                ].map(([dia, horario]) => (
                  <div
                    key={dia}
                    className="flex items-center justify-between gap-4 border-b border-white/10 py-3 first:pt-0"
                  >
                    <span>{dia}</span>
                    <span className="shrink-0 text-white/45">{horario}</span>
                  </div>
                ))}
              </div>

              <p className="mt-4 text-xs text-white/45">
                Atendimento com horário agendado.
              </p>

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

          {/* LINHA INFERIOR ATUALIZADA */}
          <div className="flex flex-col gap-6 pt-8 text-[10px] tracking-[0.12em] text-white/40 md:flex-row md:items-center md:justify-between">
            <p>© 2026 CLEIDE BEAUTY SALÃO</p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="/politica-de-privacidade"
                className="transition hover:text-[#B59B80]"
              >
                POLÍTICA DE PRIVACIDADE
              </a>

              <div className="[&_button]:cursor-pointer [&_button]:text-[10px] [&_button]:tracking-[0.12em] [&_button]:text-white/40 [&_button]:no-underline [&_button:hover]:text-[#B59B80]">
                <PrivacySettingsButton />
              </div>
            </div>

            <a
              href="#inicio"
              className="transition hover:text-white"
            >
              VOLTAR AO TOPO ↑
            </a>
          </div>

          {/* CRÉDITO DO DESENVOLVEDOR */}
          <p className="mt-8 text-center text-[10px] tracking-[0.12em] text-white/30 md:text-left">
            SITE DESENVOLVIDO POR{" "}
            <a
              href="https://www.forxdigital.com.br"
              target="_blank"
              rel="noopener"
              className="text-white/50 transition hover:text-[#B59B80]"
            >
              FORX DIGITAL ↗
            </a>
          </p>
        </div>
      </footer>

      {/* WHATSAPP FLUTUANTE */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Agendar horário pelo WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#1C1C1C] text-white shadow-xl transition duration-300 hover:scale-110 hover:bg-[#8A6748]"
      >
        <WhatsAppIcon size={25} />
      </a>
    </main>
  );
}


"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

export const SERVICOS_ORCAMENTO = [
  "Corte Feminino",
  "Escova Modelada",
  "Hidratação Profunda",
  "Reconstrução",
  "Cronograma Capilar",
  "Mechas e Finalização",
  "Loiro Iluminado",
  "Morena Iluminada",
  "Coloração Global",
  "Retoque de Raiz",
  "Penteados Sociais",
  "Noivas e Madrinhas",
  "Maquiagem Social",
  "Sobrancelhas",
  "Manicure & Pedicure",
  "Outro / não sei ainda",
];

// Mesmos horários do rodapé e do schema em app/layout.tsx
const HORARIOS: Record<number, [string, string] | null> = {
  0: null, // domingo
  1: null, // segunda
  2: ["09:00", "19:00"],
  3: ["09:00", "19:00"],
  4: ["09:00", "19:00"],
  5: ["09:00", "19:00"],
  6: ["08:00", "17:00"],
};

type Form = { nome: string; whatsapp: string; servico: string; data: string; horario: string };
const vazio: Form = { nome: "", whatsapp: "", servico: "", data: "", horario: "" };

function hojeISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function mascaraTelefone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

// DDD válido (11–99, sem zero) + fixo de 8 dígitos ou celular de 9 começando em 9
function telefoneValido(v: string) {
  const d = v.replace(/\D/g, "");
  if (!/^[1-9][1-9]/.test(d)) return false;
  if (d.length === 11) return d[2] === "9";
  return d.length === 10 && /[2-5]/.test(d[2]);
}

function dataBR(iso: string) {
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}

type Props = {
  open: boolean;
  onClose: () => void;
  whatsappNumber: string;
};

// O pai troca a `key` a cada abertura, então o formulário sempre começa limpo.
export default function QuoteModal({ open, onClose, whatsappNumber }: Props) {
  const [form, setForm] = useState<Form>(vazio);
  const [erros, setErros] = useState<Partial<Record<keyof Form, string>>>({});
  const [enviado, setEnviado] = useState<Form | null>(null);
  const firstField = useRef<HTMLInputElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<Element | null>(null);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement;
    const t = window.setTimeout(() => firstField.current?.focus(), 60);
    return () => {
      window.clearTimeout(t);
      (lastFocus.current as HTMLElement | null)?.focus?.();
    };
  }, [open]);

  // Mantém o foco dentro do diálogo
  useEffect(() => {
    if (!open) return;
    const trap = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !dialog.current) return;
      const els = dialog.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea'
      );
      if (!els.length) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", trap);
    return () => window.removeEventListener("keydown", trap);
  }, [open]);

  const set = (k: keyof Form, v: string) => {
    setForm((f) => ({ ...f, [k]: k === "whatsapp" ? mascaraTelefone(v) : v }));
    if (erros[k]) setErros((e) => ({ ...e, [k]: undefined }));
  };

  function validar(f: Form) {
    const e: Partial<Record<keyof Form, string>> = {};
    if (f.nome.trim().length < 2) e.nome = "Conte como podemos chamar você.";
    if (!telefoneValido(f.whatsapp)) e.whatsapp = "Informe DDD + número, ex.: (11) 91234-5678.";
    if (!f.servico) e.servico = "Escolha um serviço.";
    if (!f.data) e.data = "Escolha uma data.";
    else if (f.data < hojeISO()) e.data = "Escolha uma data de hoje em diante.";
    else {
      const dia = new Date(`${f.data}T12:00:00`).getDay();
      const h = HORARIOS[dia];
      if (!h) e.data = "Atendemos de terça a sábado.";
      else if (!f.horario) e.horario = "Escolha um horário.";
      else if (f.horario < h[0] || f.horario > h[1])
        e.horario = `Nesse dia atendemos das ${h[0]} às ${h[1]}.`;
    }
    if (!f.horario && !e.horario && !e.data) e.horario = "Escolha um horário.";
    return e;
  }

  function enviar(ev: FormEvent) {
    ev.preventDefault();
    const e = validar(form);
    setErros(e);
    if (Object.keys(e).length) return;
    setEnviado({ ...form, nome: form.nome.trim() });
    setForm(vazio);
  }

  const whatsappLink = enviado
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        [
          "Olá! Gostaria de solicitar um orçamento/pré-agendamento no Cleide Beauty Salão.",
          "",
          `*Nome:* ${enviado.nome}`,
          `*WhatsApp:* ${enviado.whatsapp}`,
          `*Serviço:* ${enviado.servico}`,
          `*Data desejada:* ${dataBR(enviado.data)}`,
          `*Horário desejado:* ${enviado.horario}`,
        ].join("\n")
      )}`
    : "#";

  const field = (k: keyof Form) => ({
    id: `orc-${k}`,
    "aria-invalid": erros[k] ? true : undefined,
    "aria-describedby": erros[k] ? `orc-${k}-erro` : undefined,
  });
  const erro = (k: keyof Form) =>
    erros[k] ? (
      <span id={`orc-${k}-erro`} className="q-err">
        {erros[k]}
      </span>
    ) : null;

  return (
    <div
      className={`q-backdrop${open ? " is-open" : ""}`}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      aria-hidden={!open}
      inert={!open}
      data-lenis-prevent
    >
      <div
        ref={dialog}
        className="q-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="orc-titulo"
      >
        <button type="button" className="q-close" onClick={onClose} aria-label="Fechar">
          <span aria-hidden="true">×</span>
        </button>

        {enviado ? (
          <div className="q-done" role="status">
            <p className="q-label">Pedido recebido</p>
            <h2 id="orc-titulo" className="q-title">
              Obrigada, {enviado.nome.split(" ")[0]}.
            </h2>
            <dl className="q-summary">
              <div><dt>Serviço</dt><dd>{enviado.servico}</dd></div>
              <div><dt>Data</dt><dd>{dataBR(enviado.data)}</dd></div>
              <div><dt>Horário</dt><dd>{enviado.horario}</dd></div>
              <div><dt>WhatsApp</dt><dd>{enviado.whatsapp}</dd></div>
            </dl>
            <p className="q-note">
              Envie o pedido pelo WhatsApp do salão: a Cleide confirma a disponibilidade e o valor
              por lá.
            </p>
            <a className="btn btn-brass q-submit" href={whatsappLink} target="_blank" rel="noopener noreferrer">
              Enviar pelo WhatsApp
            </a>
          </div>
        ) : (
          <form onSubmit={enviar} noValidate>
            <p className="q-label">Orçamento e pré-agendamento</p>
            <h2 id="orc-titulo" className="q-title">Solicitar orçamento.</h2>

            <label className="q-field">
              <span>Nome</span>
              <input
                ref={firstField}
                {...field("nome")}
                autoComplete="name"
                maxLength={80}
                value={form.nome}
                onChange={(e) => set("nome", e.target.value)}
              />
              {erro("nome")}
            </label>

            <label className="q-field">
              <span>WhatsApp</span>
              <input
                {...field("whatsapp")}
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="(11) 91234-5678"
                value={form.whatsapp}
                onChange={(e) => set("whatsapp", e.target.value)}
              />
              {erro("whatsapp")}
            </label>

            <label className="q-field">
              <span>Serviço desejado</span>
              <select {...field("servico")} value={form.servico} onChange={(e) => set("servico", e.target.value)}>
                <option value="">Selecione</option>
                {SERVICOS_ORCAMENTO.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              {erro("servico")}
            </label>

            <div className="q-row">
              <label className="q-field">
                <span>Data</span>
                <input {...field("data")} type="date" min={hojeISO()} value={form.data} onChange={(e) => set("data", e.target.value)} />
                {erro("data")}
              </label>
              <label className="q-field">
                <span>Horário</span>
                <input {...field("horario")} type="time" step={900} value={form.horario} onChange={(e) => set("horario", e.target.value)} />
                {erro("horario")}
              </label>
            </div>

            <p className="q-hint">Terça a sexta, 9h–19h · Sábado, 8h–17h</p>

            <button type="submit" className="btn btn-dark q-submit">
              Solicitar orçamento
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

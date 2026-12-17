"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EDITORIAL_EASE, MagneticWrap } from "./MotionPrimitives";

const WHATSAPP_NUMBER = "5511937367090";

const servicos = [
  "Corte feminino",
  "Escova",
  "Progressiva",
  "Coloração",
  "Mechas",
  "Hidratação capilar",
  "Reconstrução capilar",
  "Tratamento capilar",
  "Penteado",
  "Design de sobrancelhas",
  "Outro serviço",
];

type FormData = {
  nome: string;
  servico: string;
  data: string;
  horario: string;
  observacoes: string;
};

const initialForm: FormData = {
  nome: "",
  servico: "",
  data: "",
  horario: "",
  observacoes: "",
};

const inputClassName =
  "block w-full min-w-0 max-w-full appearance-none rounded-xl " +
  "border border-[#E5DAD0] bg-white px-4 py-3 " +
  "text-base text-[#332820] outline-none box-border " +
  "transition-all duration-200 " +
  "hover:border-[#C9B5A2] focus:border-[#8A6748] focus:ring-2 focus:ring-[#8A6748]/15";

const labelClassName =
  "mb-2 block text-sm font-medium text-[#493B30]";

function getLocalDate() {
  const hoje = new Date();

  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const dia = String(hoje.getDate()).padStart(2, "0");

  return `${ano}-${mes}-${dia}`;
}

function formatarData(data: string) {
  const [ano, mes, dia] = data.split("-");

  return `${dia}/${mes}/${ano}`;
}

type AgendamentoFormProps = {
  servico?: string;
  onServicoChange?: (servico: string) => void;
};

export default function AgendamentoForm({
  servico: servicoControlado,
  onServicoChange,
}: AgendamentoFormProps) {
  const [form, setForm] = useState<FormData>(initialForm);
  const [erro, setErro] = useState("");

  const hoje = getLocalDate();
  const servicoAtual =
    servicoControlado !== undefined ? servicoControlado : form.servico;

  function atualizarCampo(campo: keyof FormData, valor: string) {
    if (campo === "servico" && onServicoChange) {
      onServicoChange(valor);
    } else {
      setForm((anterior) => ({
        ...anterior,
        [campo]: valor,
      }));
    }

    if (erro) {
      setErro("");
    }
  }

  function enviarAgendamento(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nome = form.nome.trim();
    const servico = servicoAtual;
    const data = form.data;
    const horario = form.horario;
    const observacoes = form.observacoes.trim();

    if (!nome || !servico || !data || !horario) {
      setErro("Preencha nome, serviço, data e horário para continuar.");
      return;
    }

    if (data < getLocalDate()) {
      setErro("Selecione uma data de hoje em diante.");
      return;
    }

    const mensagem = [
      "Olá! Gostaria de solicitar um agendamento no Cleide Beauty Salão.",
      "",
      `*Nome:* ${nome}`,
      `*Serviço:* ${servico}`,
      `*Data desejada:* ${formatarData(data)}`,
      `*Horário desejado:* ${horario}`,
      ...(observacoes ? [`*Observações:* ${observacoes}`] : []),
      "",
      "Gostaria de confirmar a disponibilidade desse horário. Obrigada!",
    ].join("\n");

    const url =
      `https://wa.me/${WHATSAPP_NUMBER}` +
      `?text=${encodeURIComponent(mensagem)}`;

    window.location.href = url;
  }

  return (
    <div className="mx-auto w-full min-w-0 max-w-2xl">
      <div className="w-full min-w-0 max-w-full overflow-hidden rounded-[28px] border border-[#EDE2D6] bg-[#FFFCF9] px-5 py-7 shadow-[0_24px_60px_rgba(57,39,25,0.14)] transition-colors duration-500 sm:px-8 sm:py-9 md:px-10">
        <form
          onSubmit={enviarAgendamento}
          className="w-full min-w-0 max-w-full space-y-5"
          aria-label="Solicitar agendamento"
        >
          {/* NOME E SERVIÇO */}
          <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
            <div className="min-w-0">
              <label htmlFor="agendamento-nome" className={labelClassName}>
                Seu nome
              </label>

              <input
                id="agendamento-nome"
                type="text"
                name="nome"
                autoComplete="name"
                required
                maxLength={100}
                placeholder="Como podemos chamar você?"
                value={form.nome}
                onChange={(event) => atualizarCampo("nome", event.target.value)}
                className={inputClassName}
              />
            </div>

            {/* SERVIÇO */}
            <div className="min-w-0">
              <label htmlFor="agendamento-servico" className={labelClassName}>
                Serviço desejado
              </label>

              <select
                id="agendamento-servico"
                name="servico"
                required
                value={servicoAtual}
                onChange={(event) =>
                  atualizarCampo("servico", event.target.value)
                }
                className={inputClassName}
              >
                <option value="">Selecione o serviço</option>

                {servicos.map((servico) => (
                  <option key={servico} value={servico}>
                    {servico}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* DATA E HORÁRIO */}
          <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
            <div className="w-full min-w-0 max-w-full">
              <label htmlFor="agendamento-data" className={labelClassName}>
                Data desejada
              </label>

              <input
                id="agendamento-data"
                name="data"
                type="date"
                required
                min={hoje}
                value={form.data}
                onChange={(event) => atualizarCampo("data", event.target.value)}
                className={inputClassName}
                style={{
                  width: "100%",
                  minWidth: 0,
                  maxWidth: "100%",
                }}
              />
            </div>

            <div className="w-full min-w-0 max-w-full">
              <label htmlFor="agendamento-horario" className={labelClassName}>
                Horário desejado
              </label>

              <input
                id="agendamento-horario"
                name="horario"
                type="time"
                required
                step={900}
                value={form.horario}
                onChange={(event) =>
                  atualizarCampo("horario", event.target.value)
                }
                className={inputClassName}
                style={{
                  width: "100%",
                  minWidth: 0,
                  maxWidth: "100%",
                }}
              />
            </div>
          </div>

          {/* OBSERVAÇÕES */}
          <div className="min-w-0">
            <label
              htmlFor="agendamento-observacoes"
              className={labelClassName}
            >
              Observações{" "}
              <span className="font-normal text-[#9D8E81]">(opcional)</span>
            </label>

            <textarea
              id="agendamento-observacoes"
              name="observacoes"
              rows={2}
              maxLength={500}
              placeholder="Conte algum detalhe sobre o atendimento..."
              value={form.observacoes}
              onChange={(event) =>
                atualizarCampo("observacoes", event.target.value)
              }
              className={`${inputClassName} resize-y`}
            />
          </div>

          {/* ERRO */}
          <AnimatePresence>
            {erro && (
              <motion.p
                role="alert"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {erro}
              </motion.p>
            )}
          </AnimatePresence>

          {/* BOTÃO */}
          <MagneticWrap strength={0.14} className="w-full">
            <motion.button
              type="submit"
              whileTap={{ scale: 0.99 }}
              className="group flex w-full min-w-0 cursor-pointer items-center justify-center gap-3 rounded-full bg-[#80664F] px-5 py-4 text-center text-sm font-medium text-white shadow-[0_12px_28px_rgba(107,80,60,0.25)] transition-all duration-300 hover:bg-[#6B503C] hover:shadow-[0_16px_34px_rgba(107,80,60,0.34)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80664F] sm:text-base"
            >
              <svg
                width="20"
                height="20"
                viewBox="-1 -1 26 26"
                fill="currentColor"
                aria-hidden="true"
                className="shrink-0 transition-transform duration-300 group-hover:scale-110"
              >
                {/* Ícone oficial do WhatsApp */}
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
              </svg>

              <span className="min-w-0">Solicitar agendamento</span>
            </motion.button>
          </MagneticWrap>

          <p className="text-center text-xs leading-5 text-[#8D7D70]">
            Ao clicar, você será direcionada ao WhatsApp para confirmar a
            disponibilidade.
          </p>
        </form>
      </div>
    </div>
  );
}

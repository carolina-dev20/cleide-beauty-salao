
"use client";

import { useState, type FormEvent } from "react";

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
  "transition-colors duration-200 " +
  "focus:border-[#8A6748] focus:ring-2 focus:ring-[#8A6748]/15";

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

export default function AgendamentoForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [erro, setErro] = useState("");

  const hoje = getLocalDate();

  function atualizarCampo(
    campo: keyof FormData,
    valor: string
  ) {
    setForm((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));

    if (erro) {
      setErro("");
    }
  }

  function enviarAgendamento(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const nome = form.nome.trim();
    const servico = form.servico;
    const data = form.data;
    const horario = form.horario;
    const observacoes = form.observacoes.trim();

    if (!nome || !servico || !data || !horario) {
      setErro(
        "Preencha nome, serviço, data e horário para continuar."
      );
      return;
    }

    if (data < getLocalDate()) {
      setErro(
        "Selecione uma data de hoje em diante."
      );
      return;
    }

    const mensagem = [
      "Olá! Gostaria de solicitar um agendamento no Cleide Beauty Salão.",
      "",
      `*Nome:* ${nome}`,
      `*Serviço:* ${servico}`,
      `*Data desejada:* ${formatarData(data)}`,
      `*Horário desejado:* ${horario}`,
      ...(observacoes
        ? [`*Observações:* ${observacoes}`]
        : []),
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
      <div className="w-full min-w-0 max-w-full overflow-hidden rounded-3xl bg-[#FFFCF9] px-4 py-6 shadow-[0_18px_50px_rgba(57,39,25,0.10)] sm:px-7 sm:py-8 md:px-9">
        <form
          onSubmit={enviarAgendamento}
          className="w-full min-w-0 max-w-full space-y-4"
          aria-label="Solicitar agendamento"
        >
          {/* NOME E SERVIÇO */}
          <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
          <div className="min-w-0">
            <label
              htmlFor="agendamento-nome"
              className={labelClassName}
            >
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
              onChange={(event) =>
                atualizarCampo(
                  "nome",
                  event.target.value
                )
              }
              className={inputClassName}
            />
          </div>

          {/* SERVIÇO */}
          <div className="min-w-0">
            <label
              htmlFor="agendamento-servico"
              className={labelClassName}
            >
              Serviço desejado
            </label>

            <select
              id="agendamento-servico"
              name="servico"
              required
              value={form.servico}
              onChange={(event) =>
                atualizarCampo(
                  "servico",
                  event.target.value
                )
              }
              className={inputClassName}
            >
              <option value="">
                Selecione o serviço
              </option>

              {servicos.map((servico) => (
                <option
                  key={servico}
                  value={servico}
                >
                  {servico}
                </option>
              ))}
            </select>
          </div>
          </div>

          {/* DATA E HORÁRIO */}
          <div className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2">
            <div className="w-full min-w-0 max-w-full">
              <label
                htmlFor="agendamento-data"
                className={labelClassName}
              >
                Data desejada
              </label>

              <input
                id="agendamento-data"
                name="data"
                type="date"
                required
                min={hoje}
                value={form.data}
                onChange={(event) =>
                  atualizarCampo(
                    "data",
                    event.target.value
                  )
                }
                className={inputClassName}
                style={{
                  width: "100%",
                  minWidth: 0,
                  maxWidth: "100%",
                }}
              />
            </div>

            <div className="w-full min-w-0 max-w-full">
              <label
                htmlFor="agendamento-horario"
                className={labelClassName}
              >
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
                  atualizarCampo(
                    "horario",
                    event.target.value
                  )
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
              <span className="font-normal text-[#9D8E81]">
                (opcional)
              </span>
            </label>

            <textarea
              id="agendamento-observacoes"
              name="observacoes"
              rows={2}
              maxLength={500}
              placeholder="Conte algum detalhe sobre o atendimento..."
              value={form.observacoes}
              onChange={(event) =>
                atualizarCampo(
                  "observacoes",
                  event.target.value
                )
              }
              className={`${inputClassName} resize-y`}
            />
          </div>

          {/* ERRO */}
          {erro && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
            >
              {erro}
            </p>
          )}

          {/* BOTÃO */}
          <button
            type="submit"
            className="flex w-full min-w-0 items-center justify-center gap-3 rounded-xl bg-[#80664F] px-4 py-4 text-center text-sm font-medium text-white transition-colors duration-300 hover:bg-[#6B503C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80664F] sm:text-base"
          >
            <svg
              width="20"
              height="20"
              viewBox="-1 -1 26 26"
              fill="currentColor"
              aria-hidden="true"
              className="shrink-0"
            >
              {/* Ícone oficial do WhatsApp */}
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
            </svg>

            <span className="min-w-0">
              Solicitar agendamento
            </span>
          </button>

          <p className="text-center text-xs leading-5 text-[#8D7D70]">
            Ao clicar, você será direcionada ao WhatsApp
            para confirmar a disponibilidade.
          </p>
        </form>
      </div>
    </div>
  );
}

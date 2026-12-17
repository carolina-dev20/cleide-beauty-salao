import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description: "Conheça a Política de Privacidade do Cleide Beauty Salão.",
  // Sem isto, a página herdaria o canonical "/" do layout e o Google
  // a trataria como cópia da página inicial.
  alternates: {
    canonical: "/politica-de-privacidade",
  },
};

export default function PoliticaDePrivacidade() {
  return (
    <main className="min-h-screen bg-[#F3ECE4] px-6 py-16 text-[#1C1C1C] md:py-24">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8A6748] transition-opacity hover:opacity-70"
        >
          ← Voltar ao início
        </Link>

        <p className="mb-3 text-[10px] uppercase tracking-[0.28em] text-[#A48160]">
          Cleide Beauty Salão
        </p>

        <h1 className="mb-10 font-editorial text-4xl font-normal italic text-[#1C1C1C] sm:text-5xl">
          Política de Privacidade
        </h1>

        <div className="space-y-8 rounded-[24px] border border-[#DFD3C5] bg-[#FFFCF9] p-7 leading-relaxed text-[#4E443B] shadow-[0_16px_40px_rgba(38,27,18,0.06)] sm:p-10">
          <section>
            <h2 className="mb-2 text-lg font-medium text-[#1C1C1C]">
              1. Sobre esta política
            </h2>
            <p>
              O Cleide Beauty Salão respeita a privacidade das pessoas que
              visitam seu site e busca tratar informações pessoais com
              transparência.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-medium text-[#1C1C1C]">
              2. Agendamentos
            </h2>
            <p>
              Ao solicitar um agendamento, você poderá informar seu nome,
              serviço desejado, data, horário e observações. Essas informações
              são utilizadas para atender à sua solicitação.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-medium text-[#1C1C1C]">
              3. Google Analytics
            </h2>
            <p>
              Com sua autorização, utilizamos o Google Analytics para analisar
              visitas e melhorar a experiência no site. Você pode recusar o uso
              dessas métricas.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-medium text-[#1C1C1C]">
              4. Serviços externos
            </h2>
            <p>
              O site pode conter links para WhatsApp, Instagram e Google Maps. Ao
              acessar esses serviços, você estará sujeito às respectivas
              políticas de privacidade.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-medium text-[#1C1C1C]">
              5. Seus direitos
            </h2>
            <p>
              Você pode solicitar informações, correção ou exclusão de dados
              pessoais, conforme aplicável pela Lei Geral de Proteção de Dados
              (LGPD).
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-medium text-[#1C1C1C]">
              6. Contato
            </h2>
            <p>
              Para dúvidas sobre privacidade, entre em contato com o Cleide
              Beauty Salão pelos canais disponíveis no site.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}

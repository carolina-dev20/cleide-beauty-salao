import CleideHomeClient, {
  type Avaliacao,
  type ServicoCard,
} from "./components/CleideHomeClient";
import type { Numero } from "./components/StatsBand";

// ==========================================
// LINKS DO SALÃO
// ==========================================

const whatsappNumber = "5511937367090";

const instagramUrl = "https://www.instagram.com/cleidebeautysalao/";

const mapsUrl = "https://maps.app.goo.gl/7xAtNkbc5DRCaQs3A";

// ==========================================
// DEPOIMENTOS DO GOOGLE
// ==========================================
// Copie avaliações REAIS do perfil do salão no Google, sem editar o texto.
// Use só o primeiro nome da cliente.

const avaliacoes: Avaliacao[] = [
  {
    nome: "Carina",
    cor: "#7E57C2",
    quando: "há 1 mês",
    texto: "Amei o resultado!",
  },
  {
    nome: "Lívia",
    cor: "#79624E",
    quando: "há 1 mês",
    texto:
      "ótima cabeleireira, super atenciosa com tudo. Produtos de qualidade e muito cheirosos, indico muitooo💖",
  },
  {
    nome: "Ramine",
    cor: "#5F736B",
    quando: "há 1 mês",
    texto:
      "Ótima profissional, trabalha muito bem, ambiente confortável! Super recomendo... 💖👏🏽",
  },
];

// ==========================================
// NÚMEROS (contam do zero quando aparecem na tela)
// ==========================================
// Use só números verdadeiros: edite valor/rótulo à vontade.

const numeros: Numero[] = [
  { valor: 500, prefixo: "+", rotulo: "clientes atendidas" },
  { valor: 20, prefixo: "+", rotulo: "anos de experiência" },
  { valor: 15, rotulo: "serviços de beleza" },
  { valor: 2004, rotulo: "cuidando de você desde", semSeparador: true },
];

// ==========================================
// SERVIÇOS (fotos reais em public/assets)
// ==========================================

const servicos: ServicoCard[] = [
  {
    titulo: "Mechas e finalização",
    legenda: "Iluminação suave com ondas definidas.",
    imagem: "/assets/service_1.jpg",
    alt: "Mechas e finalização com ondas definidas no Cleide Beauty Salão",
  },
  {
    titulo: "Loiro iluminado",
    legenda: "Mechas luminosas com movimento natural.",
    imagem: "/assets/service_2.jpg",
    alt: "Loiro iluminado realizado no Cleide Beauty Salão",
  },
  {
    titulo: "Coloração",
    legenda: "Cor uniforme, brilho intenso e maciez.",
    imagem: "/assets/service_3.jpg",
    alt: "Coloração capilar realizada no Cleide Beauty Salão",
  },
  {
    titulo: "Penteados",
    legenda: "Textura e acabamento para ocasiões especiais.",
    imagem: "/assets/service_4.jpg",
    alt: "Penteado com acabamento para ocasiões especiais no Cleide Beauty Salão",
  },
];

export default function Home() {
  return (
    <CleideHomeClient
      whatsappNumber={whatsappNumber}
      instagramUrl={instagramUrl}
      mapsUrl={mapsUrl}
      avaliacoes={avaliacoes}
      servicos={servicos}
      numeros={numeros}
    />
  );
}

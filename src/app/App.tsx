import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  ChevronRight,
  Shield,
  Clock,
  MapPin,
  Award,
  Thermometer,
  Wind,
  ArrowRight,
  Settings2,
  Check,
} from "lucide-react";
import { IntecLogo } from "./components/IntecLogo";
import { ComponentesEletricos } from "./components/ComponentesEletricos";

const WHATSAPP_NUMBER = "5545991271590";
const WA_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Olá!%20Gostaria%20de%20solicitar%20uma%20cotação.`;

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const navLinks = [
  { label: "Início", href: "#home" },
  { label: "Sobre Nós", href: "#sobre" },
  { label: "Produtos", href: "#produtos" },
  { label: "Contato", href: "#contato" },
];

// Especificações técnicas — Catálogo INTEC, jan/2026 (Portfolio/Catálogo INTEC - JAN2026.pdf)
const rtciModels = [
  { modelo: "RTCI 300", capacidade: "300 W", consumo: "38 W", ruido: "68 dB(A)", peso: "25 kg", altura: "900 mm" },
  { modelo: "RTCI 450", capacidade: "450 W", consumo: "38 W", ruido: "68 dB(A)", peso: "28 kg", altura: "900 mm" },
  { modelo: "RTCI 600", capacidade: "600 W", consumo: "38 W", ruido: "72 dB(A)", peso: "32 kg", altura: "1071 mm" },
  { modelo: "RTCI 850", capacidade: "850 W", consumo: "110 W", ruido: "72 dB(A)", peso: "35 kg", altura: "1071 mm" },
  { modelo: "RTCI 900", capacidade: "900 W", consumo: "110 W", ruido: "72 dB(A)", peso: "39 kg", altura: "1300 mm" },
  { modelo: "RTCI 1000", capacidade: "1000 W", consumo: "110 W", ruido: "72 dB(A)", peso: "42 kg", altura: "1300 mm" },
];

const rcteModels = [
  { modelo: "RCTE 600", capacidade: "600 W", disjuntorAC: "6 A", disjuntorDC: "4 A", consumo: "690 W", ruido: "68 dB(A)", fluido: "R-134a", peso: "45 kg", altura: "1214 mm", largura: "345 mm", profundidade: "337 mm" },
  { modelo: "RCTE 800", capacidade: "800 W", disjuntorAC: "6 A", disjuntorDC: "4 A", consumo: "750 W", ruido: "68 dB(A)", fluido: "R-134a", peso: "52 kg", altura: "1214 mm", largura: "345 mm", profundidade: "337 mm" },
  { modelo: "RCTE 1000", capacidade: "1000 W", disjuntorAC: "10 A", disjuntorDC: "4 A", consumo: "950 W", ruido: "72 dB(A)", fluido: "R-134a", peso: "64 kg", altura: "1214 mm", largura: "345 mm", profundidade: "337 mm" },
  { modelo: "RCTE 1300", capacidade: "1300 W", disjuntorAC: "10 A", disjuntorDC: "4 A", consumo: "1050 W", ruido: "72 dB(A)", fluido: "R-134a", peso: "70 kg", altura: "1214 mm", largura: "345 mm", profundidade: "337 mm" },
  { modelo: "RCTE 1700", capacidade: "1700 W", disjuntorAC: "10 A", disjuntorDC: "4 A", consumo: "1170 W", ruido: "74 dB(A)", fluido: "R-22", peso: "77 kg", altura: "1423 mm", largura: "466 mm", profundidade: "397 mm" },
  { modelo: "RCTE 2000", capacidade: "2000 W", disjuntorAC: "10 A", disjuntorDC: "4 A", consumo: "1350 W", ruido: "74 dB(A)", fluido: "R-22", peso: "78 kg", altura: "1423 mm", largura: "466 mm", profundidade: "397 mm" },
  { modelo: "RCTE 3500", capacidade: "3500 W", disjuntorAC: "16 A", disjuntorDC: "4 A", consumo: "1500 W", ruido: "76 dB(A)", fluido: "R-22", peso: "85 kg", altura: "1150 mm", largura: "400 mm", profundidade: "430 mm" },
  { modelo: "RCTE 4500", capacidade: "4500 W", disjuntorAC: "16 A", disjuntorDC: "6 A", consumo: "1900 W", ruido: "76 dB(A)", fluido: "R-22", peso: "88 kg", altura: "1130 mm", largura: "490 mm", profundidade: "523 mm" },
  { modelo: "RCTE 5000", capacidade: "5000 W", disjuntorAC: "20 A", disjuntorDC: "6 A", consumo: "2200 W", ruido: "76 dB(A)", fluido: "R-22", peso: "95 kg", altura: "1651 mm", largura: "505 mm", profundidade: "492 mm" },
  { modelo: "RCTE 6000", capacidade: "6000 W", disjuntorAC: "20 A", disjuntorDC: "6 A", consumo: "2350 W", ruido: "76 dB(A)", fluido: "R-22", peso: "99 kg", altura: "1610 mm", largura: "510 mm", profundidade: "700 mm" },
  { modelo: "RCTE 7000", capacidade: "7000 W", disjuntorAC: "20 A", disjuntorDC: "6 A", consumo: "2560 W", ruido: "76 dB(A)", fluido: "R-22", peso: "105 kg", altura: "1610 mm", largura: "510 mm", profundidade: "700 mm" },
];

const productSeries = [
  {
    id: "rtci",
    model: "Série RTCI",
    name: "Trocador de Calor Ar/Água",
    subtitle: "Versões Indoor e Outdoor",
    description:
      "Remove o calor do interior do painel elétrico sem misturar o ar interno com o ambiente externo, preservando o grau de proteção (IP) do gabinete.",
    fullDescription:
      "Trocador de calor ar/água para painel elétrico: remove o calor do interior do painel sem misturar o ar interno com o ambiente externo. O calor é transferido do ar interno para um circuito de água por meio de um trocador térmico, mantendo a temperatura dos componentes dentro da faixa ideal de operação e preservando o grau de proteção (IP) do painel.",
    features: [
      "Disponíveis nas versões indoor e outdoor",
      "Tensão 48Vcc ou 127/220Vca – 60Hz",
      "Supervisão que controla a velocidade dos ventiladores",
      "Alarme de subtensão e sobretensão*",
      "Alarme de travamento dos ventiladores*",
      "Baixo consumo de energia",
      "Não alteram a estanqueidade do gabinete",
      "Rápida manutenção – baixo MTTR",
      "Instalação em portas, tetos e laterais",
    ],
    specsPreview: [
      "Versões indoor e outdoor",
      "Capacidades: 300 W até 5000 W",
      "Baixo consumo de energia",
      "Rápida manutenção – baixo MTTR",
    ],
    Icon: Thermometer,
    versions: ["Indoor", "Outdoor"],
    voltages: ["48 Vcc", "127/220 Vca – 60Hz"],
    models: rtciModels,
    commonSpecs: [
      { label: "Alimentação Elétrica (DC)", value: "48 V" },
      { label: "Temperatura Ambiente", value: "0 a 50 °C" },
      { label: "Sinal de Alarme", value: "C-NA-NF" },
      { label: "Cor", value: "RAL 7035" },
      { label: "Largura", value: "507 mm" },
      { label: "Profundidade", value: "147 mm" },
    ],
  },
  {
    id: "rcte",
    model: "Série RCTE",
    name: "Condicionador de Ar Outdoor",
    subtitle: "Climatização de Painel Elétrico Outdoor",
    description:
      "Remove o calor de painéis eletromecânicos por compressão de vapor, com design compacto para instalação em portas, laterais e tetos do gabinete.",
    fullDescription:
      "Projetados para as condições climáticas do Brasil, os Condicionadores de Ar Outdoor da linha RCTE removem o calor de painéis eletromecânicos por compressão de vapor. O design compacto permite instalação em portas, laterais e tetos do gabinete. Um controlador de temperatura digital garante visualização e controle preciso da temperatura interna do painel, enquanto os defletores de ar reduzem o curto-circuito de ar (by-pass) e otimizam a eficiência do sistema. Em caso de falha no sistema de refrigeração ou interrupção da alimentação AC, o sistema de emergência free cooling (24 ou 48 Vdc) aciona um ventilador que mantém a ventilação do painel, atenuando o acréscimo de temperatura interna.",
    features: [
      "Tensão de alimentação 220Vac – 60Hz (outras tensões sob consulta)",
      "Temperatura controlada no interior do painel",
      "Umidade relativa do ar estável entre 40% e 60%",
      "Controlador de temperatura digital",
      "Sinalização de alarmes de subtensão e sobretensão",
      "Sinalização de falha no circuito de refrigeração",
      "Sistema free cooling em 24 ou 48 Vdc",
      "Controle de condensação",
      "Maior quantidade de aletas por in² e maior vazão de ar por m³",
      "Filtro de ar lavável na parte frontal",
      "Rápida manutenção – baixo MTTR",
      "Instalação em portas, teto e laterais",
    ],
    specsPreview: [
      "11 capacidades: 600 W a 7000 W",
      "Free cooling 24 ou 48 Vdc",
      "Controlador digital de temperatura",
      "Projetado para o clima brasileiro",
    ],
    Icon: Wind,
    freeCoolingOptions: ["24 Vdc", "48 Vdc"],
    models: rcteModels,
    commonSpecs: [
      { label: "Alimentação Elétrica (AC)", value: "220 V 1Φ – 60 Hz" },
      { label: "Alimentação Elétrica (DC)", value: "48 V" },
      { label: "Temperatura Ambiente", value: "0 a 50 °C" },
      { label: "Cor", value: "RAL 7035" },
    ],
  },
];

const differentials = [
  {
    Icon: Shield,
    title: "Qualidade Certificada",
    desc: "Equipamentos fabricados com materiais de primeira linha e controle de qualidade rigoroso, atendendo às normas técnicas ABNT, ASME e NR-13.",
  },
  {
    Icon: Clock,
    title: "Suporte Técnico Especializado",
    desc: "Equipe técnica disponível para consultoria, dimensionamento de equipamentos e suporte pós-venda com agilidade e precisão na resposta.",
  },
  {
    Icon: MapPin,
    title: "Atendimento Nacional",
    desc: "Atendemos indústrias em todo o território nacional, com logística eficiente para entrega e comissionamento dos equipamentos.",
  },
  {
    Icon: Award,
    title: "Soluções Personalizadas",
    desc: "Cada projeto é dimensionado conforme as especificações técnicas — temperatura, pressão, vazão e tipo de fluido de trabalho.",
  },
];

const stats = [
  { value: "+6", label: "Anos de Experiência" },
  { value: "100%", label: "Projetos Personalizados" },
  { value: "24/7", label: "Suporte Técnico" },
  { value: "Nacional", label: "Abrangência" },
];

const contactItems = [
  { label: "WhatsApp", value: "+55 (45) 99127-1590" },
  { label: "E-mail", value: "vendas.intecindustrial@gmail.com" },
  { label: "Horário", value: "Seg–Sex, 8h às 18h" },
];

type ProductSeries = (typeof productSeries)[number];

function ProductConfiguratorModal({
  product,
  onClose,
}: {
  product: ProductSeries;
  onClose: () => void;
}) {
  const [modelIndex, setModelIndex] = useState(0);
  const [version, setVersion] = useState(product.versions?.[0] ?? "");
  const [voltage, setVoltage] = useState(product.voltages?.[0] ?? "");
  const [freeCooling, setFreeCooling] = useState(product.freeCoolingOptions?.[0] ?? "");

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const model = product.models[modelIndex] as Record<string, string>;

  const selectionSummary = [
    `${model.modelo} (${model.capacidade})`,
    version || null,
    voltage || null,
    freeCooling ? `Free cooling ${freeCooling}` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  const waMessage = [
    `Olá! Gostaria de solicitar uma cotação para o equipamento ${product.model} — ${product.name}.`,
    `Modelo: ${model.modelo} (${model.capacidade})`,
    version ? `Versão: ${version}` : null,
    voltage ? `Tensão: ${voltage}` : null,
    freeCooling ? `Free cooling: ${freeCooling}` : null,
  ]
    .filter(Boolean)
    .join("\n");

  const waHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waMessage)}`;

  const modelSpecEntries = Object.entries(model).filter(
    ([key]) => key !== "modelo" && key !== "capacidade"
  );
  const specLabels: Record<string, string> = {
    consumo: "Consumo Total",
    ruido: "Nível de Ruído",
    peso: "Peso",
    altura: "Altura",
    largura: "Largura",
    profundidade: "Profundidade",
    disjuntorAC: "Disjuntor Curva C (AC)",
    disjuntorDC: "Disjuntor Curva C (DC)",
    fluido: "Fluido Refrigerante",
  };

  return (
    <div
      className="fixed inset-0 z-[60] bg-[#0D1B3F]/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`Configurar ${product.name}`}
    >
      <div
        className="bg-white w-full max-w-3xl max-h-[88vh] overflow-y-auto shadow-2xl border-t-4 border-[#1464D8]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white flex items-start justify-between gap-4 px-6 sm:px-9 py-6 border-b border-[#0D1B3F]/10">
          <div>
            <p className="text-[#1464D8] text-[10px] font-bold tracking-[0.3em] uppercase mb-2">
              {product.model} · {product.subtitle}
            </p>
            <h3
              className="text-[#0D1B3F] text-2xl sm:text-3xl font-extrabold uppercase leading-tight"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {product.name}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Fechar"
            className="flex-shrink-0 w-9 h-9 flex items-center justify-center text-[#0D1B3F] hover:bg-[#F0F4FA] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 sm:px-9 py-8 flex flex-col gap-9">
          <p className="text-[#6B7A99] text-[14px] leading-[1.8]">{product.fullDescription}</p>

          {/* Features */}
          <div>
            <p className="text-[#0D1B3F] text-[11px] font-bold tracking-[0.25em] uppercase mb-4">
              Principais Características
            </p>
            <div className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {product.features.map((f) => (
                <div key={f} className="flex items-start gap-2.5 text-[13px] text-[#0D1B3F]">
                  <Check className="w-3.5 h-3.5 text-[#1464D8] flex-shrink-0 mt-0.5" />
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="w-full h-px bg-[#0D1B3F]/10" />

          {/* Configurator */}
          <div>
            <p className="text-[#1464D8] text-[10px] font-bold tracking-[0.3em] uppercase mb-1">
              Monte seu Equipamento
            </p>
            <p className="text-[#6B7A99] text-[13px] mb-6">
              Selecione as características desejadas para ver as especificações e pedir sua cotação.
            </p>

            <div className="flex flex-col gap-6">
              {product.versions && (
                <div>
                  <p className="text-[#0D1B3F] text-[11px] font-bold tracking-[0.2em] uppercase mb-2.5">
                    Versão
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {product.versions.map((v) => (
                      <button
                        key={v}
                        onClick={() => setVersion(v)}
                        className={`px-4 py-2 text-[12px] font-semibold border transition-colors ${
                          version === v
                            ? "bg-[#0D1B3F] text-white border-[#0D1B3F]"
                            : "bg-white text-[#0D1B3F] border-[#0D1B3F]/20 hover:border-[#1464D8]"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.voltages && (
                <div>
                  <p className="text-[#0D1B3F] text-[11px] font-bold tracking-[0.2em] uppercase mb-2.5">
                    Tensão de Alimentação
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {product.voltages.map((v) => (
                      <button
                        key={v}
                        onClick={() => setVoltage(v)}
                        className={`px-4 py-2 text-[12px] font-semibold border transition-colors ${
                          voltage === v
                            ? "bg-[#0D1B3F] text-white border-[#0D1B3F]"
                            : "bg-white text-[#0D1B3F] border-[#0D1B3F]/20 hover:border-[#1464D8]"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {product.freeCoolingOptions && (
                <div>
                  <p className="text-[#0D1B3F] text-[11px] font-bold tracking-[0.2em] uppercase mb-2.5">
                    Sistema Free Cooling
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {product.freeCoolingOptions.map((v) => (
                      <button
                        key={v}
                        onClick={() => setFreeCooling(v)}
                        className={`px-4 py-2 text-[12px] font-semibold border transition-colors ${
                          freeCooling === v
                            ? "bg-[#0D1B3F] text-white border-[#0D1B3F]"
                            : "bg-white text-[#0D1B3F] border-[#0D1B3F]/20 hover:border-[#1464D8]"
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="text-[#0D1B3F] text-[11px] font-bold tracking-[0.2em] uppercase mb-2.5">
                  Capacidade / Modelo
                </p>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                  {product.models.map((m, i) => (
                    <button
                      key={m.modelo}
                      onClick={() => setModelIndex(i)}
                      className={`px-2 py-3 text-center border transition-colors ${
                        modelIndex === i
                          ? "bg-[#1464D8] text-white border-[#1464D8]"
                          : "bg-white text-[#0D1B3F] border-[#0D1B3F]/20 hover:border-[#1464D8]"
                      }`}
                    >
                      <div className="text-[12px] font-extrabold leading-tight">{m.modelo}</div>
                      <div
                        className={`text-[10px] font-semibold ${
                          modelIndex === i ? "text-white/70" : "text-[#6B7A99]"
                        }`}
                      >
                        {m.capacidade}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="w-full h-px bg-[#0D1B3F]/10" />

          {/* Spec sheet for selected model */}
          <div>
            <p className="text-[#0D1B3F] text-[11px] font-bold tracking-[0.25em] uppercase mb-4">
              Especificações — {model.modelo}
            </p>
            <div className="border border-[#0D1B3F]/10">
              {[
                { label: "Capacidade", value: model.capacidade },
                ...modelSpecEntries.map(([key, value]) => ({
                  label: specLabels[key] ?? key,
                  value,
                })),
                ...product.commonSpecs,
              ].map((row, i) => (
                <div
                  key={row.label}
                  className={`flex items-center justify-between px-4 py-2.5 text-[12.5px] ${
                    i % 2 === 0 ? "bg-[#F0F4FA]" : "bg-white"
                  }`}
                >
                  <span className="text-[#6B7A99] font-medium">{row.label}</span>
                  <span className="text-[#0D1B3F] font-bold">{row.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer / CTA */}
        <div className="sticky bottom-0 bg-white border-t border-[#0D1B3F]/10 px-6 sm:px-9 py-6 flex flex-col gap-3">
          <p className="text-[#6B7A99] text-[11.5px]">
            Configuração selecionada: <span className="text-[#0D1B3F] font-semibold">{selectionSummary}</span>
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2.5 bg-[#25D366] text-white py-4 text-[12px] font-bold tracking-[0.2em] uppercase hover:bg-[#1ebe5a] transition-colors"
          >
            <WhatsAppIcon className="w-4 h-4" />
            Pedir Cotação deste Modelo
          </a>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSeriesId, setActiveSeriesId] = useState<string | null>(null);
  const heroRef = useRef<HTMLElement>(null);
  const activeProduct = productSeries.find((p) => p.id === activeSeriesId) ?? null;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 56);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      const offset = 80;
      const top = (el as HTMLElement).getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* ── Floating WhatsApp ─────────────────────────────────── */}
      <a
        href={WA_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-[#25D366] text-white pl-4 pr-5 py-3 shadow-xl hover:bg-[#1ebe5a] transition-all duration-200 hover:scale-105 group"
        style={{ borderRadius: 2 }}
      >
        <WhatsAppIcon className="w-5 h-5 flex-shrink-0" />
        <span className="text-xs font-bold tracking-widest uppercase hidden sm:block">
          WhatsApp
        </span>
      </a>

      {/* ── Navbar ───────────────────────────────────────────── */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-white border-b border-[#0D1B3F]/10 shadow-sm"
            : "bg-transparent border-b border-white/10"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
          <button
            onClick={() => scrollTo("#home")}
            className="flex-shrink-0 focus-visible:outline-none"
            aria-label="INTEC Soluções Industriais"
          >
            <IntecLogo
              iconSize={34}
              showTagline={false}
              primary={scrolled ? "#0D1B3F" : "#FFFFFF"}
              accent={scrolled ? "#1464D8" : "#3E82F5"}
              textColor={scrolled ? "#0D1B3F" : "#FFFFFF"}
            />
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className={`text-[11px] font-bold tracking-[0.22em] uppercase transition-colors ${
                  scrolled
                    ? "text-[#0D1B3F] hover:text-[#1464D8]"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </button>
            ))}
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#1464D8] text-white px-5 py-2.5 text-[11px] font-bold tracking-[0.2em] uppercase hover:bg-[#0F50B8] transition-colors"
            >
              Solicitar Cotação
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className={`md:hidden p-2 ${scrolled ? "text-[#0D1B3F]" : "text-white"}`}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile drawer */}
        {menuOpen && (
          <div className="md:hidden bg-[#0D1B3F]">
            <nav className="px-6 py-6 flex flex-col gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => scrollTo(link.href)}
                  className="text-white/80 text-xs font-bold tracking-[0.25em] uppercase text-left py-3 border-b border-white/10 last:border-0 hover:text-white transition-colors"
                >
                  {link.label}
                </button>
              ))}
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 text-xs font-bold tracking-widest uppercase hover:bg-[#1ebe5a] transition-colors"
              >
                <WhatsAppIcon className="w-5 h-5" />
                Falar no WhatsApp
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* ── Hero ──────────────────────────────────────────────── */}
      <section
        id="home"
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden bg-[#0D1B3F]"
      >
        {/* Depth layer 1 — ambient light sources, far back */}
        <div
          className="absolute -top-56 -right-40 w-[720px] h-[720px] rounded-full pointer-events-none blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(20,100,216,0.32) 0%, rgba(20,100,216,0) 70%)" }}
        />
        <div
          className="absolute -bottom-60 -left-40 w-[560px] h-[560px] rounded-full pointer-events-none blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(20,100,216,0.14) 0%, rgba(20,100,216,0) 70%)" }}
        />

        {/* Subtle technical grid texture on the solid navy background */}
        <div
          className="absolute inset-0 opacity-[0.05] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, #1464D8 1px, transparent 1px), linear-gradient(to bottom, #1464D8 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
          role="presentation"
        />

        {/* Geometric decoration — echoes logo mark, layered far → near for depth */}
        <div className="absolute right-0 inset-y-0 w-1/2 pointer-events-none overflow-hidden">
          <div className="absolute right-[-140px] top-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-[#1464D8]/8 rotate-45 blur-[2px]" />
          <div className="absolute right-[-80px] top-1/2 -translate-y-1/2 w-[480px] h-[480px] border border-[#1464D8]/20 rotate-45" />
          <div className="absolute right-[-20px] top-1/2 -translate-y-1/2 w-[320px] h-[320px] border border-[#1464D8]/25 rotate-45" />
          <div className="absolute right-[60px] top-1/4 w-[3px] h-[40%] bg-gradient-to-b from-transparent via-[#1464D8]/50 to-transparent" />
        </div>

        {/* Vignette — darkens edges slightly so content plane reads closer/brighter */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 38% 45%, transparent 35%, rgba(5,10,26,0.5) 100%)" }}
        />

        {/* Foreground grain of light directly behind the headline, closest layer */}
        <div
          className="absolute left-0 top-1/3 w-[420px] h-[420px] rounded-full pointer-events-none blur-3xl"
          style={{ background: "radial-gradient(circle, rgba(20,100,216,0.16) 0%, rgba(20,100,216,0) 65%)" }}
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-36 grid lg:grid-cols-12 gap-12 items-center w-full">
          {/* Copy */}
          <div className="lg:col-span-7 xl:col-span-6">
            <p className="text-[#1464D8] text-[10px] font-bold tracking-[0.38em] uppercase mb-7">
              Soluções Industriais de Alto Padrão
            </p>
            <h1
              className="text-white text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.0] tracking-tight uppercase mb-7"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Tecnologia e{" "}
              <span className="text-[#1464D8]">Eficiência</span>{" "}
              para a Indústria
            </h1>
            <p className="text-white/65 text-[15px] leading-[1.75] mb-10 max-w-[480px]">
              Empresa especializada em soluções térmicas e projetos personalizados para a indústria.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollTo("#produtos")}
                className="flex items-center justify-center gap-2.5 bg-[#1464D8] text-white px-8 py-4 text-[11px] font-bold tracking-[0.22em] uppercase hover:bg-[#0F50B8] transition-colors shadow-[0_12px_30px_-8px_rgba(20,100,216,0.55)]"
              >
                Nossos Produtos
                <ChevronRight className="w-4 h-4" />
              </button>
              <a
                href={WA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2.5 bg-[#25D366] text-white px-8 py-4 text-[11px] font-bold tracking-[0.22em] uppercase hover:bg-[#1ebe5a] transition-colors shadow-[0_12px_30px_-8px_rgba(37,211,102,0.45)]"
              >
                <WhatsAppIcon className="w-4 h-4" />
                Solicitar Cotação
              </a>
            </div>
          </div>

          {/* Stats grid */}
          <div className="lg:col-span-5 xl:col-span-4 xl:col-start-9 grid grid-cols-2 gap-px bg-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.5)]">
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-[#0D1B3F]/60 backdrop-blur-md p-7 border border-white/8"
              >
                <div
                  className="text-[#1464D8] text-3xl font-extrabold mb-1"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {s.value}
                </div>
                <div className="text-white/50 text-[10px] font-bold tracking-[0.25em] uppercase">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom line accent */}
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#1464D8] via-[#1464D8]/60 to-transparent" />
      </section>

      {/* ── Sobre Nós ─────────────────────────────────────────── */}
      <section id="sobre" className="py-24 lg:py-36 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            {/* Dark panel */}
            <div className="lg:col-span-5 bg-[#0D1B3F] p-10 lg:p-12 self-start">
              <p className="text-[#1464D8] text-[10px] font-bold tracking-[0.38em] uppercase mb-5">
                Sobre a Empresa
              </p>
              <h2
                className="text-white text-4xl lg:text-5xl font-extrabold leading-[1.05] uppercase mb-5"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Expertise em Soluções Industriais
              </h2>
              <div className="w-10 h-[3px] bg-[#1464D8] mb-8" />
              <p className="text-white/65 text-[14px] leading-[1.8] mb-6">
                A INTEC Soluções Industriais atua no fornecimento de equipamentos e serviços de alta tecnologia para o setor industrial, com foco em eficiência térmica e confiabilidade operacional. Também fornece componentes para montagem de painéis e instalações elétricas: terminais, tubos termocontráteis e acessórios.
              </p>
              <p className="text-white/65 text-[14px] leading-[1.8]">
                Nossa equipe técnica especializada apoia desde a especificação do equipamento ideal até o comissionamento e suporte pós-venda, garantindo a continuidade da sua linha de produção.
              </p>
            </div>

            {/* Differentials */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="mb-10">
                <p className="text-[#6B7A99] text-[10px] font-bold tracking-[0.38em] uppercase mb-4">
                  Por que escolher a INTEC
                </p>
                <h3
                  className="text-[#0D1B3F] text-2xl lg:text-3xl font-extrabold uppercase leading-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Comprometimento técnico em cada equipamento entregue.
                </h3>
              </div>

              <div className="flex flex-col">
                {differentials.map(({ Icon, title, desc }, i) => (
                  <div
                    key={title}
                    className={`flex gap-5 py-7 ${
                      i < differentials.length - 1
                        ? "border-b border-[#0D1B3F]/10"
                        : ""
                    }`}
                  >
                    <div className="flex-shrink-0 w-10 h-10 bg-[#1464D8] flex items-center justify-center">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-[#0D1B3F] text-[13px] font-bold tracking-wide mb-1.5">
                        {title}
                      </h4>
                      <p className="text-[#6B7A99] text-[13px] leading-[1.75]">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Produtos ─────────────────────────────────────────── */}
      <section id="produtos" className="py-24 lg:py-36 bg-[#F0F4FA]">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          {/* Section header */}
          <div className="mb-14">
            <p className="text-[#1464D8] text-[10px] font-bold tracking-[0.38em] uppercase mb-4">
              Linha de Equipamentos
            </p>
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
              <h2
                className="text-[#0D1B3F] text-4xl lg:text-5xl font-extrabold uppercase leading-[1.05]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Equipamentos<br className="hidden lg:block" /> Industriais
              </h2>
              <p className="text-[#6B7A99] text-[14px] leading-[1.75] max-w-md">
                Linha completa de soluções para refrigeração e controle térmico de máquinas industriais, dimensionadas para alta performance e longa vida útil.
              </p>
            </div>
            <div className="w-full h-px bg-[#0D1B3F]/12 mt-10" />
          </div>

          {/* Product cards */}
          <div className="grid sm:grid-cols-2 gap-8 max-w-4xl mx-auto lg:max-w-none">
            {productSeries.map((product) => {
              const { id, model, name, description, specsPreview, Icon } = product;
              const openConfigurator = () => setActiveSeriesId(id);
              return (
                <article
                  key={id}
                  role="button"
                  tabIndex={0}
                  onClick={openConfigurator}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      openConfigurator();
                    }
                  }}
                  className="bg-white flex flex-col group hover:shadow-2xl transition-shadow duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1464D8]"
                >
                  {/* Image placeholder */}
                  <div className="relative h-56 bg-[#0D1B3F] overflow-hidden flex-shrink-0">
                    {/* Subtle grid pattern */}
                    <div
                      className="absolute inset-0 opacity-[0.06]"
                      style={{
                        backgroundImage:
                          "linear-gradient(to right, #1464D8 1px, transparent 1px), linear-gradient(to bottom, #1464D8 1px, transparent 1px)",
                        backgroundSize: "32px 32px",
                      }}
                    />
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
                      <div className="w-14 h-14 border border-[#1464D8]/30 flex items-center justify-center">
                        <Icon className="w-7 h-7 text-[#1464D8]/60" />
                      </div>
                      <span className="text-white/40 text-[9px] font-bold tracking-[0.35em] uppercase">
                        Clique para configurar
                      </span>
                    </div>
                    {/* Geometric accents */}
                    <div className="absolute -right-6 -bottom-6 w-24 h-24 border border-[#1464D8]/15 rotate-45" />
                    <div className="absolute right-8 top-6 w-12 h-12 border border-[#1464D8]/10 rotate-45" />
                    {/* Bottom accent bar */}
                    <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1464D8]" />

                    {/* Hover affordance — invites the user to click and configure */}
                    <div className="absolute inset-0 bg-[#0D1B3F]/85 flex flex-col items-center justify-center gap-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-12 h-12 border border-[#1464D8] flex items-center justify-center bg-[#1464D8]/10 group-hover:scale-105 transition-transform">
                        <Settings2 className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-white text-[11px] font-bold tracking-[0.2em] uppercase">
                        Configurar Equipamento
                      </span>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="flex flex-col flex-1 p-8">
                    <p className="text-[#1464D8] text-[10px] font-bold tracking-[0.3em] uppercase mb-2">
                      {model}
                    </p>
                    <h3
                      className="text-[#0D1B3F] text-xl font-extrabold uppercase mb-4 leading-tight"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {name}
                    </h3>
                    <p className="text-[#6B7A99] text-[13px] leading-[1.75] mb-6 flex-1">
                      {description}
                    </p>

                    {/* Specs */}
                    <ul className="flex flex-col gap-2 mb-7">
                      {specsPreview.map((spec) => (
                        <li
                          key={spec}
                          className="flex items-center gap-2.5 text-[12px] text-[#0D1B3F] font-semibold"
                        >
                          <div className="w-1.5 h-1.5 bg-[#1464D8] flex-shrink-0" />
                          {spec}
                        </li>
                      ))}
                    </ul>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openConfigurator();
                      }}
                      className="flex items-center justify-center gap-2.5 bg-[#0D1B3F] text-white py-3.5 text-[11px] font-bold tracking-[0.22em] uppercase hover:bg-[#1464D8] transition-colors"
                    >
                      <Settings2 className="w-4 h-4" />
                      Configurar e Pedir Cotação
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Componentes elétricos (terminais, termocontráteis e acessórios) */}
          <ComponentesEletricos whatsappNumber={WHATSAPP_NUMBER} />
        </div>
      </section>

      {/* ── Contato ──────────────────────────────────────────── */}
      <section id="contato" className="relative py-24 lg:py-36 bg-[#0D1B3F] overflow-hidden">
        {/* Decorative geometry */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -left-24 top-1/2 -translate-y-1/2 w-72 h-72 border border-[#1464D8]/12 rotate-45" />
          <div className="absolute -left-12 top-1/2 -translate-y-1/2 w-48 h-48 border border-[#1464D8]/08 rotate-45" />
          <div className="absolute right-0 -bottom-20 w-[420px] h-[420px] border border-white/04 rotate-12" />
          <div className="absolute right-24 top-12 w-[2px] h-32 bg-gradient-to-b from-transparent via-[#1464D8]/40 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <p className="text-[#1464D8] text-[10px] font-bold tracking-[0.38em] uppercase mb-6">
            Fale com Nossa Equipe Técnica
          </p>
          <h2
            className="text-white text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase leading-[1.0] mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Solicite Sua{" "}
            <span className="text-[#1464D8]">Cotação</span>
            <br />
            Agora
          </h2>
          <p className="text-white/55 text-[15px] max-w-lg mx-auto mb-12 leading-[1.75]">
            Nossa equipe técnica está pronta para dimensionar a solução ideal para sua indústria. Atendimento ágil e especializado via WhatsApp.
          </p>

          <a
            href={WA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-4 bg-[#25D366] text-white px-12 py-5 text-[12px] font-bold tracking-[0.25em] uppercase hover:bg-[#1ebe5a] transition-all duration-200 hover:scale-105 shadow-2xl"
          >
            <WhatsAppIcon className="w-6 h-6" />
            Falar no WhatsApp
            <ArrowRight className="w-5 h-5" />
          </a>

          {/* Contact details */}
          <div className="mt-16 pt-12 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-10">
            {contactItems.map(({ label, value }) => (
              <div key={label}>
                <p className="text-[#1464D8] text-[10px] font-bold tracking-[0.35em] uppercase mb-2">
                  {label}
                </p>
                <p className="text-white/60 text-[14px]">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="bg-[#070D20] py-10 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span
              className="text-white text-lg font-extrabold tracking-wider"
              style={{ fontFamily: "var(--font-display)" }}
            >
              INTEC
            </span>
            <span className="text-[#6B7A99] text-[10px] font-bold tracking-[0.3em] uppercase">
              Soluções Industriais
            </span>
          </div>

          <p className="text-[#6B7A99] text-[11px] tracking-wide text-center">
            © {new Date().getFullYear()} INTEC Soluções Industriais Ltda. Todos os direitos reservados.
          </p>

          <nav className="flex items-center gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-[#6B7A99] text-[10px] font-bold tracking-[0.25em] uppercase hover:text-white transition-colors"
              >
                {link.label}
              </button>
            ))}
          </nav>
        </div>
      </footer>

      {/* ── Configurador de Produto (popup) ─────────────────────── */}
      {activeProduct && (
        <ProductConfiguratorModal
          product={activeProduct}
          onClose={() => setActiveSeriesId(null)}
        />
      )}
    </div>
  );
}

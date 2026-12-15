import { ArrowRight } from "lucide-react";

import olhal from "../../imports/componentes/olhal.jpg";
import forquilha from "../../imports/componentes/forquilha.jpg";
import pino from "../../imports/componentes/pino.jpg";
import ilhos from "../../imports/componentes/ilhos.jpg";
import machoFemea from "../../imports/componentes/macho-femea.jpg";
import luva from "../../imports/componentes/luva.jpg";
import bullet from "../../imports/componentes/bullet.jpg";
import hermafrodita from "../../imports/componentes/hermafrodita.jpg";
import compressao from "../../imports/componentes/compressao.jpg";
import termo2a1 from "../../imports/componentes/termo-2a1.jpg";
import termoAdesivado from "../../imports/componentes/termo-adesivado.jpg";
import termo35kv from "../../imports/componentes/termo-35kv.jpg";
import malha from "../../imports/componentes/malha.jpg";
import abracadeiras from "../../imports/componentes/abracadeiras.jpg";
import piercing from "../../imports/componentes/piercing.jpg";

type Componente = {
  name: string;
  desc: string;
  img: string;
  specs: [string, string][];
};

type Grupo = {
  id: string;
  label: string;
  title: string;
  intro: string;
  items: Componente[];
  footnote?: string;
};

const grupos: Grupo[] = [
  {
    id: "terminais",
    label: "Condutores de 0,25 a 240 mm²",
    title: "Terminais Elétricos",
    intro:
      "Terminais para conexão e acabamento de condutores em painéis elétricos, máquinas e instalações industriais. Versões pré-isoladas (vermelho 0,5–1,5 mm², azul 1,5–2,5 mm², amarelo 4–6 mm²), totalmente isoladas e sem isolação, em cobre ou latão estanhado.",
    items: [
      { name: "Terminal Olhal", img: olhal, desc: "Fixação por parafuso passante — máxima segurança na conexão.", specs: [["Versões", "pré-isolado e sem isolação"], ["Cabo", "0,5 a 35 mm²"], ["Furo", "Ø 3 a 12 mm"]] },
      { name: "Terminal Forquilha", img: forquilha, desc: "Instala sem remover totalmente o parafuso.", specs: [["Versões", "pré-isolado e sem isolação"], ["Cabo", "0,5 a 10 mm²"], ["Furo", "Ø 3 a 8 mm"]] },
      { name: "Terminal Pino", img: pino, desc: "Para bornes e disjuntores de aperto direto.", specs: [["Versões", "pré-isolado e sem isolação, curto e longo"], ["Cabo", "0,5 a 35 mm²"], ["Pino", "10 a 21 mm"]] },
      { name: "Terminal Tubular (Ilhós)", img: ilhos, desc: "Acabamento de cabos flexíveis em bornes e réguas.", specs: [["Versões", "simples, longo, duplo e sem isolação"], ["Cabo", "0,25 a 150 mm²"], ["Duplo", "2× 0,5 a 2× 16 mm²"]] },
      { name: "Terminal Macho e Fêmea", img: machoFemea, desc: "Conexões de encaixe tipo faston.", specs: [["Versões", "pré-isolado, totalmente isolado, sem isolação e em rolo"], ["Cabo", "0,5 a 6 mm²"], ["Lingueta", "2,8 · 4,8 · 6,3 mm"]] },
      { name: "Luva de Emenda", img: luva, desc: "Emenda isolada de condutores, topo a topo.", specs: [["Versão", "isolada"], ["Cabo", "0,5 a 10 mm²"], ["Cores", "vermelho, azul, amarelo"]] },
      { name: "Terminal Bullet", img: bullet, desc: "Conexão cilíndrica de encaixe rápido.", specs: [["Versões", "macho pré-isolado e fêmea totalmente isolada"], ["Cabo", "0,5 a 6 mm²"], ["Diâmetro", "Ø 4 e 5 mm"]] },
      { name: "Terminal Hermafrodita", img: hermafrodita, desc: "Macho e fêmea no mesmo terminal — permite derivação.", specs: [["Versão", "pré-isolado"], ["Cabo", "0,5 a 6 mm²"], ["Lingueta", "6,35 × 0,8 mm"]] },
      { name: "Terminal de Compressão", img: compressao, desc: "Cobre estanhado, resistente à corrosão.", specs: [["Aplicação", "cabos de potência"], ["Cabo", "6 a 240 mm²"], ["Furo", "Ø 5 a 12 mm"]] },
    ],
    footnote: "Demais medidas sob consulta.",
  },
  {
    id: "termocontrateis",
    label: "Isolação, proteção e organização",
    title: "Termocontráteis e Acessórios",
    intro:
      "Tubos termocontráteis em poliolefina, malhas e abraçadeiras para isolar, identificar, proteger e organizar cabos e chicotes. Retardantes de chama, livres de halogênios, resistentes a UV e abrasão — certificações RoHS, UL 224 e CSA.",
    items: [
      { name: "Termocontrátil 2:1", img: termo2a1, desc: "Isolação e identificação de cabos e emendas.", specs: [["Diâmetro", "Ø 0,8 a 150 mm"], ["Cores", "11 cores, incluindo verde/amarelo (terra)"], ["Trabalho", "−45 a 125 °C"]] },
      { name: "Termocontrátil Adesivado", img: termoAdesivado, desc: "Adesivo interno — vedação contra umidade.", specs: [["Contração", "3:1 e 4:1, parede média ou dupla"], ["Diâmetro", "Ø 3,2 a 115 mm"], ["Embalagem", "barras de 1,22 m ou bobinas de 200 m"]] },
      { name: "Termocontrátil 35 kV", img: termo35kv, desc: "Isolação de barramentos e média tensão.", specs: [["Material", "poliolefina reticulada, vermelho"], ["Diâmetro", "Ø 30 a 100 mm"], ["Trabalho", "−45 a 105 °C"]] },
      { name: "Malha Expansível", img: malha, desc: "Proteção mecânica de chicotes, sem aquecimento.", specs: [["Material", "poliéster (PET), expansão 3×"], ["Largura", "3 a 50 mm"], ["Trabalho", "−50 a 150 °C"]] },
      { name: "Abraçadeiras de Nylon", img: abracadeiras, desc: "Amarração e organização de cabos.", specs: [["Material", "nylon 6.6, natural ou preta"], ["Tamanho", "80 a 550 mm × 2,5 a 9 mm"], ["Trabalho", "−20 a 105 °C"]] },
      { name: "Conector Perfurante", img: piercing, desc: "Derivação sem descascar o cabo principal.", specs: [["Lâminas", "bimetálicas"], ["Principal", "10 a 185 mm²"], ["Norma", "UL 486C / CSA 22.2"]] },
    ],
    footnote:
      "Também fornecemos conector modular de bateria (50 A, cabos de 4 a 16 mm²) e fita isolante antichama em PVC (19 mm, rolos de 5 e 10 m).",
  },
];

function waLink(whatsappNumber: string, item: string) {
  const msg = `Olá! Gostaria de solicitar uma cotação de: ${item}.`;
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;
}

export function ComponentesEletricos({ whatsappNumber }: { whatsappNumber: string }) {
  return (
    <div id="componentes" className="mt-24 lg:mt-32 scroll-mt-24">
      {/* Header */}
      <div className="mb-14">
        <p className="text-[#1464D8] text-[10px] font-bold tracking-[0.38em] uppercase mb-4">
          Componentes para Montagem Elétrica
        </p>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <h2
            className="text-[#0D1B3F] text-4xl lg:text-5xl font-extrabold uppercase leading-[1.05]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Componentes<br className="hidden lg:block" /> Elétricos
          </h2>
          <p className="text-[#6B7A99] text-[14px] leading-[1.75] max-w-md">
            Terminais, tubos termocontráteis e acessórios para a montagem de painéis e instalações elétricas — linha completa de bitolas e medidas.
          </p>
        </div>
        <div className="w-full h-px bg-[#0D1B3F]/12 mt-10" />
      </div>

      <div className="flex flex-col gap-20">
        {grupos.map((grupo) => (
          <div key={grupo.id}>
            {/* Group title */}
            <div className="grid lg:grid-cols-12 gap-6 lg:gap-12 mb-10">
              <div className="lg:col-span-5">
                <p className="text-[#6B7A99] text-[10px] font-bold tracking-[0.3em] uppercase mb-2">
                  {grupo.label}
                </p>
                <h3
                  className="text-[#0D1B3F] text-2xl lg:text-3xl font-extrabold uppercase leading-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {grupo.title}
                </h3>
                <div className="w-10 h-[3px] bg-[#1464D8] mt-4" />
              </div>
              <p className="lg:col-span-7 text-[#6B7A99] text-[13px] leading-[1.8] self-end">
                {grupo.intro}
              </p>
            </div>

            {/* Cards */}
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {grupo.items.map((item) => (
                <article
                  key={item.name}
                  className="bg-white flex flex-col border-t-[3px] border-[#1464D8] group hover:shadow-xl transition-shadow duration-300"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-white">
                    <img
                      src={item.img}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="flex flex-col flex-1 p-6">
                    <h4
                      className="text-[#0D1B3F] text-lg font-extrabold uppercase leading-tight mb-1.5"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {item.name}
                    </h4>
                    <p className="text-[#6B7A99] text-[12px] leading-[1.7] mb-4">{item.desc}</p>
                    <dl className="flex flex-col gap-1.5 mb-5 flex-1">
                      {item.specs.map(([label, value]) => (
                        <div key={label} className="flex gap-2 text-[12px] leading-[1.5]">
                          <dt className="text-[#1464D8] font-bold whitespace-nowrap">{label}:</dt>
                          <dd className="text-[#0D1B3F]">{value}</dd>
                        </div>
                      ))}
                    </dl>
                    <a
                      href={waLink(whatsappNumber, item.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#0D1B3F] text-[11px] font-bold tracking-[0.2em] uppercase hover:text-[#1464D8] transition-colors"
                    >
                      Pedir Cotação
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              ))}
            </div>

            {grupo.footnote && (
              <p className="text-[#6B7A99] text-[12px] italic mt-6">{grupo.footnote}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

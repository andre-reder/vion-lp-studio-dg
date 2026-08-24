import { motion } from "framer-motion";
import {
  Scissors,
  Palette,
  Sparkles,
  Sun,
  Leaf,
  Eye,
  ArrowUpRight,
} from "lucide-react";

const SERVICES = [
  {
    icon: Scissors,
    title: "Cortes autorais",
    tag: "Feminino · Masculino",
    desc: "Cortes que valorizam o formato do seu rosto, a textura do seu fio e o seu estilo de vida. Não trabalhamos com fórmula pronta — cada corte nasce de uma conversa sobre como você quer se ver no dia a dia e quanto tempo dispõe para cuidar em casa.",
  },
  {
    icon: Palette,
    title: "Coloração & mechas",
    tag: "Personalizada",
    desc: "Do retoque de raiz à transformação completa, com técnicas adaptadas ao seu tom natural e à saúde do fio. Priorizamos cores que envelhecem bem, mantêm brilho e respeitam a estrutura capilar — com manutenção pensada para o seu ritmo.",
  },
  {
    icon: Sparkles,
    title: "Tratamentos profundos",
    tag: "Reconstrução",
    desc: "Protocolos de hidratação, nutrição e reconstrução selecionados conforme o diagnóstico do seu cabelo. Cada sessão é um plano — não um pacote fixo — para devolver movimento, brilho e resistência ao fio tratado ou quimicamente processado.",
  },
  {
    icon: Sun,
    title: "Escovas & finalização",
    tag: "Para cada ocasião",
    desc: "Da escova de domingo à finalização para um evento, com acabamento que dura e respeita o seu fio. Trabalhamos temperatura e produtos de acordo com o seu tipo de cabelo, para um resultado natural que não pesa e não danifica.",
  },
  {
    icon: Eye,
    title: "Sobrancelhas & olhar",
    tag: "Design & henna",
    desc: "Design de sobrancelhas feito a partir do seu formato facial, com técnicas de pinça, henna ou brow lamination quando fazem sentido. O objetivo é enquadrar o olhar e valorizar a expressão — nunca seguir um molde da moda.",
  },
  {
    icon: Leaf,
    title: "Estética & cuidados",
    tag: "Rosto · Corpo",
    desc: "Procedimentos estéticos de cuidado com a pele e o corpo, conduzidos com produtos selecionados e protocolo adequado a cada biotipo. Da limpeza de pele ao tratamento relaxante, pensados para a sua rotina e necessidades.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Services() {
  return (
    <section
      id="servicos"
      className="relative border-t border-[#3A2E22] bg-[#1C1712] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#C8895A]">
              Cap. 03 — O que praticamos
            </span>
            <h2 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-4xl font-light leading-[1.05] tracking-[-0.02em] text-[#F2EBE0] sm:text-5xl lg:text-6xl">
              Serviços pensados
              <span className="italic text-[#C8895A]"> como ofício</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#B8A994]">
            Cada serviço é conduzido como um pequeno projeto: diagnóstico,
            proposta, execução e orientação para a manutenção em casa. Nada é
            automático.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-10% 0px" }}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <motion.article
                key={s.title}
                variants={item}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative flex h-full flex-col rounded-sm border border-[#3A2E22] bg-[#1C1712] p-7 transition-colors duration-300 hover:bg-[#241D16] sm:p-8"
              >
                <div className="mb-5 flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#C8895A]/30 bg-[#C8895A]/10 text-[#C8895A]">
                    <Icon className="h-5 w-5" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-[#3A2E22] transition-all duration-300 group-hover:text-[#C8895A]" />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-light text-[#F2EBE0]">
                  {s.title}
                </h3>
                <p className="mb-5 mt-3 flex-1 text-sm leading-relaxed text-[#B8A994]">
                  {s.desc}
                </p>
                <span className="self-start rounded-full border border-[#3A2E22] px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-[#C8895A]/80">
                  {s.tag}
                </span>
              </motion.article>
            );
          })}
        </motion.div>

        <p className="relative z-10 mx-auto mt-16 max-w-2xl w-full px-4 text-center text-sm leading-relaxed text-[#B8A994]">
          Não encontrou o que procurava? Conte o que você precisa — muitos
          atendimentos são combinados sob medida. A melhor forma de saber é
          conversar.
        </p>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { Calendar, MessageSquare, Sparkles, Smile } from "lucide-react";

const STEPS = [
  {
    n: "I",
    icon: Calendar,
    title: "Agende sua visita",
    desc: "Escolha um horário pelo telefone ou pelo formulário. A primeira conversa já começa antes de você chegar — perguntamos sobre o que você quer e o que já fez, para te receber melhor.",
  },
  {
    n: "II",
    icon: MessageSquare,
    title: "Consulta & diagnóstico",
    desc: "Sentamos juntas. Olhamos o seu cabelo, seu rosto, sua rotina. Você conta o que gosta e o que não gosta. Daí nasce a proposta — transparente, sem surpresa no espelho.",
  },
  {
    n: "III",
    icon: Sparkles,
    title: "O procedimento",
    desc: "Conduzimos no tempo que o procedimento pede, com técnica e produtos adequados ao seu caso. Você acompanha cada etapa, sem mistério. Ambiente calmo, no seu ritmo.",
  },
  {
    n: "IV",
    icon: Smile,
    title: "Resultado & orientação",
    desc: "Você se vê pronto — e sai sabendo como manter. Indicamos produtos, frequência e cuidados para que o resultado dure e o investimento se estenda por mais tempo em casa.",
  },
];

export default function Process() {
  return (
    <section
      id="processo"
      className="relative border-t border-[#3A2E22] bg-[#1C1712] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#C8895A]">
              Cap. 05 — A jornada
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-light leading-[1.05] tracking-[-0.02em] text-[#F2EBE0] sm:text-5xl lg:text-6xl">
              Como é ser atendido
              <span className="italic text-[#C8895A]"> no ateliê</span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#B8A994] md:col-span-5">
            Da marcação do horário ao espelho final, um caminho simples e
            transparente. Você sempre sabe onde está e o que vem em seguida.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative flex flex-col rounded-sm border border-[#3A2E22] bg-[#1C1712] p-7 transition-colors duration-300 hover:bg-[#241D16] sm:p-8"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="font-[family-name:var(--font-display)] text-5xl font-light italic text-[#C8895A]/30 transition-colors duration-300 group-hover:text-[#C8895A]/70">
                    {s.n}
                  </span>
                  <Icon className="h-6 w-6 text-[#C8895A]" />
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-light text-[#F2EBE0]">
                  {s.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-[#B8A994]">
                  {s.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { Heart, Clock, Shield, Users, Target } from "lucide-react";

const REASONS = [
  {
    n: "01",
    icon: Heart,
    title: "Atendimento sem pressa",
    desc: "Seu horário é reservado para uma pessoa só. Sem fila, sem sobreposição, sem correria no relógio. O tempo do atendimento é o tempo que o procedimento pede — e o que a sua companhia merece.",
  },
  {
    n: "02",
    icon: Target,
    title: "Resultado que combina com você",
    desc: "Não trabalhamos com molde. O corte, a cor e o tratamento são propostos a partir do seu rosto, do seu fio, da sua rotina e do que você gosta de ver no espelho — não do que está em alta esta semana.",
  },
  {
    n: "03",
    icon: Shield,
    title: "Cuidado com a saúde do fio",
    desc: "Antes de transformar, diagnosticamos. Produtos, técnicas e intensidade são escolhidos respeitando a estrutura do seu cabelo, para que o resultado bonito hoje não vire um problema amanhã.",
  },
  {
    n: "04",
    icon: Clock,
    title: "Orientação para casa",
    desc: "Você não sai só com o cabelo pronto. Sai sabendo como manter: quais produtos, qual frequência, quais cuidados. O investimento feito aqui dura mais tempo no seu dia a dia.",
  },
  {
    n: "05",
    icon: Users,
    title: "Ambiente acolhedor",
    desc: "Um ateliê pensado para você respirar. Luz natural, música, conversa ou silêncio — você escolhe o tom. É um espaço seu, enquanto estiver aqui.",
  },
];

export default function Differentials() {
  return (
    <section
      id="diferenciais"
      className="relative border-t border-[#3A2E22] bg-[#14100C] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 20% 30%, rgba(200,137,90,0.07), transparent 60%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-16 max-w-3xl">
          <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#C8895A]">
            Cap. 04 — Por que o nosso ofício
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-light leading-[1.05] tracking-[-0.02em] text-[#F2EBE0] sm:text-5xl lg:text-6xl">
            O que muda quando a beleza
            <span className="italic text-[#C8895A]"> é tratada a sério</span>
          </h2>
        </div>

        <div className="flex flex-col">
          {REASONS.map((r, i) => {
            const Icon = r.icon;
            return (
              <motion.div
                key={r.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="group grid grid-cols-1 items-start gap-6 border-t border-[#3A2E22] py-8 transition-colors duration-300 last:border-b hover:bg-[#1C1712]/40 sm:grid-cols-12 sm:gap-8 sm:py-10"
              >
                <div className="flex items-center gap-4 sm:col-span-3">
                  <span className="font-[family-name:var(--font-display)] text-3xl font-light text-[#C8895A]">
                    {r.n}
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#3A2E22] text-[#C8895A] transition-colors duration-300 group-hover:border-[#C8895A]/50">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <div className="sm:col-span-9">
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-light text-[#F2EBE0] sm:text-3xl">
                    {r.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#B8A994]">
                    {r.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

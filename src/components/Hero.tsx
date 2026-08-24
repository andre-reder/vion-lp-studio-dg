import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: 0.15 + i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "10%"]);
  const overlayOp = useTransform(scrollYProgress, [0, 1], [0.55, 0.78]);

  return (
    <section
      ref={ref}
      id="top"
      className="relative min-h-[calc(100svh-5.25rem)] overflow-hidden bg-[#14100C]"
    >
      {/* warm grain / vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(120% 80% at 75% 20%, rgba(200,137,90,0.10), transparent 60%), radial-gradient(90% 70% at 10% 90%, rgba(200,137,90,0.06), transparent 55%)",
        }}
      />

      <div className="relative z-10 mx-auto grid min-h-[calc(100svh-5.25rem)] max-w-7xl grid-cols-1 items-center gap-10 px-5 pt-6 pb-10 sm:px-8 md:grid-cols-12 md:gap-8 lg:px-12">
        {/* Text column */}
        <motion.div
          style={{ y: textY }}
          className="md:col-span-7 lg:col-span-7"
        >
          <motion.div
            custom={0}
            variants={reveal}
            initial="hidden"
            animate="show"
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-[#C8895A]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#C8895A]">
              Ateliê de Beleza · São José dos Campos
            </span>
          </motion.div>

          <h1 className="font-[family-name:var(--font-display)] text-[2.25rem] font-light leading-[1.02] tracking-[-0.02em] text-[#F2EBE0] sm:text-5xl lg:text-[3.75rem]">
            <motion.span
              custom={1}
              variants={reveal}
              initial="hidden"
              animate="show"
              className="block"
            >
              Beleza
            </motion.span>
            <motion.span
              custom={2}
              variants={reveal}
              initial="hidden"
              animate="show"
              className="block italic text-[#C8895A]"
            >
              como ofício.
            </motion.span>
            <motion.span
              custom={3}
              variants={reveal}
              initial="hidden"
              animate="show"
              className="mt-2 block text-[1.6rem] font-light leading-tight text-[#F2EBE0]/80 sm:text-3xl lg:text-[2.6rem]"
            >
              Cada gesto, um cuidado. Cada visita, uma história.
            </motion.span>
          </h1>

          <motion.p
            custom={4}
            variants={reveal}
            initial="hidden"
            animate="show"
            className="mt-6 max-w-xl text-base leading-relaxed text-[#B8A994] sm:text-lg"
          >
            No Studio DG a beleza não é pressa. É escuta, técnica e tempo dedicado
            a quem se senta na nossa cadeira — um ateliê onde o seu jeito de existir
            dita o resultado.
          </motion.p>

          <motion.div
            custom={5}
            variants={reveal}
            initial="hidden"
            animate="show"
            className="mt-7 flex flex-row flex-wrap items-center gap-3"
          >
            <a
              href="#contato"
              className="group inline-flex items-center gap-2 rounded-full bg-[#C8895A] px-6 py-3.5 text-sm font-semibold text-[#14100C] transition-all duration-300 hover:shadow-[0_10px_40px_-10px_rgba(200,137,90,0.6)] cursor-pointer"
            >
              Agendar uma visita
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#servicos"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#F2EBE0]/30 bg-[#F2EBE0]/5 px-6 py-3.5 text-sm font-semibold text-[#F2EBE0] backdrop-blur-sm transition-colors hover:border-[#C8895A]/60 hover:bg-[#C8895A]/10 cursor-pointer"
            >
              Ver serviços
            </a>
          </motion.div>

          <motion.div
            custom={6}
            variants={reveal}
            initial="hidden"
            animate="show"
            className="mt-7 hidden items-center gap-3 sm:flex"
          >
            <div className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star
                  key={i}
                  className="h-4 w-4 fill-[#C8895A] text-[#C8895A]"
                />
              ))}
            </div>
            <span className="text-[13px] text-[#B8A994]">
              Atendimento por hora marcada · experiência personalizada
            </span>
          </motion.div>
        </motion.div>

        {/* Image column */}
        <motion.div
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          className="relative md:col-span-5 lg:col-span-5"
        >
          <div className="relative overflow-hidden rounded-sm border border-[#3A2E22] shadow-2xl">
            <motion.img
              style={{ y: imgY }}
              src="https://images.pexels.com/photos/4288272/pexels-photo-4288272.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
              alt="Mulher tatuada de costas sentada diante de uma janela iluminada, em ambiente interno."
              loading="eager"
              className="h-[35vh] max-h-[35vh] w-full object-cover sm:h-[52vh] sm:max-h-none lg:h-[68vh]"
            />
            <motion.div
              style={{ opacity: overlayOp }}
              className="absolute inset-0 bg-gradient-to-t from-[#14100C] via-[#14100C]/20 to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-1">
              <span className="whitespace-nowrap font-[family-name:var(--font-display)] text-xs italic text-[#F2EBE0]/70">
                Cap. 01 — O encontro
              </span>
              <span className="whitespace-nowrap text-[10px] uppercase tracking-[0.2em] text-[#F2EBE0]/50">
                Foto · Bianca Salgado
              </span>
            </div>
          </div>
          {/* floating accent */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="absolute -left-3 -top-3 hidden rounded-sm border border-[#C8895A]/40 bg-[#1C1712]/90 px-3 py-2 backdrop-blur-sm sm:block"
          >
            <span className="font-[family-name:var(--font-display)] text-2xl italic text-[#C8895A]">
              DG
            </span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

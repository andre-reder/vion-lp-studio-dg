import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Sun, Coffee, Music, Sparkles } from "lucide-react";

const NOTES = [
  { icon: Sun, label: "Luz natural", desc: "Janelas que valorizam o tom real do seu cabelo — sem surpresa lá fora." },
  { icon: Music, label: "Som ambiente", desc: "Playlist calma, no volume que você prefere. Ou silêncio, se for o caso." },
  { icon: Coffee, label: "Companhia", desc: "Café, água, uma conversa. Você está em um espaço seu enquanto durar." },
  { icon: Sparkles, label: "Higiene", desc: "Materiais higienizados entre atendimentos. Cuidado que você vê e sente." },
];

export default function Experience() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["-8%", reduce ? "0%" : "8%"]);
  const labelY = useTransform(scrollYProgress, [0, 1], ["20%", reduce ? "0%" : "-20%"]);

  return (
    <section
      ref={ref}
      id="atelie"
      className="relative overflow-hidden border-t border-[#3A2E22] bg-[#14100C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Image with parallax */}
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative h-[60vh] overflow-hidden rounded-sm border border-[#3A2E22] shadow-2xl sm:h-[70vh]">
              <motion.img
                style={{ y: imgY }}
                src="https://images.pexels.com/photos/4288272/pexels-photo-4288272.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
                alt="Mulher tatuada de costas sentada diante de uma janela iluminada, em ambiente interno."
                loading="lazy"
                className="h-[120%] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14100C]/70 via-transparent to-[#14100C]/30" />
              <motion.div
                style={{ y: labelY }}
                className="absolute bottom-5 left-5 right-5"
              >
                <span className="font-[family-name:var(--font-display)] text-sm italic text-[#F2EBE0]/80">
                  Onde a luz entra, a beleza aparece.
                </span>
              </motion.div>
            </div>
          </motion.div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6 }}
              className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#C8895A]"
            >
              Cap. 06 — O ateliê
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 font-[family-name:var(--font-display)] text-4xl font-light leading-[1.05] tracking-[-0.02em] text-[#F2EBE0] sm:text-5xl"
            >
              Um espaço para
              <span className="italic text-[#C8895A]"> respirar</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#B8A994]"
            >
              O Studio DG foi pensado como um ateliê, não como uma linha de
              produção. Luz natural que mostra o tom real do seu cabelo, som
              ambiente que acalma, e uma cadeira onde ninguém te apressa. É um
              lugar para desacelerar enquanto cuida de si — e sair com a sensação
              de que o tempo foi bem gasto.
            </motion.p>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {NOTES.map((n, i) => {
                const Icon = n.icon;
                return (
                  <motion.div
                    key={n.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-10% 0px" }}
                    transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
                    className="flex items-start gap-3 rounded-sm border border-[#3A2E22] bg-[#1C1712] p-5"
                  >
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[#C8895A]" />
                    <div>
                      <h3 className="font-[family-name:var(--font-display)] text-base text-[#F2EBE0]">
                        {n.label}
                      </h3>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#B8A994]">
                        {n.desc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from "framer-motion";

const WORDS =
  "Acreditamos que beleza não se impõe. Revela-se. Ela já está aí — no formato do seu rosto, na textura do seu cabelo, no jeito que você se move. O nosso ofício é escutar o que já existe e devolvê-lo com mais clareza.".split(
    " "
  );

function Word({
  word,
  range,
  progress,
  reduce,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
  reduce: boolean | null;
}) {
  const opacity = reduce
    ? 1
    : useTransform(progress, range, [0.18, 1]);
  const isAccent = word === "ofício" || word === "ofício.";
  return (
    <motion.span
      style={{ opacity }}
      className={isAccent ? "italic text-[#C8895A]" : "text-[#F2EBE0]"}
    >
      {word}{" "}
    </motion.span>
  );
}

export default function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "start 0.25"],
  });

  return (
    <section
      ref={ref}
      id="manifesto"
      className="relative border-t border-[#3A2E22] bg-[#14100C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
          {/* Chapter label */}
          <div className="md:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7 }}
              className="md:sticky md:top-24"
            >
              <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#C8895A]">
                Cap. 02
              </span>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-light leading-tight text-[#F2EBE0] sm:text-4xl">
                Manifesto
              </h2>
              <div className="mt-5 h-px w-16 bg-[#3A2E22]" />
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#B8A994]">
                Antes da tesoura e do pincel, vem a conversa. É dela que nasce um
                resultado que parece seu — porque é.
              </p>
            </motion.div>
          </div>

          {/* Scroll-revealed text */}
          <div className="md:col-span-8">
            <p className="font-[family-name:var(--font-display)] text-2xl font-light leading-[1.35] tracking-[-0.01em] sm:text-3xl lg:text-[2.6rem] lg:leading-[1.3]">
              {WORDS.map((word, i) => {
                const start = i / WORDS.length;
                const end = start + 1 / WORDS.length;
                return (
                  <Word
                    key={i}
                    word={word}
                    range={[start, end]}
                    progress={scrollYProgress}
                    reduce={reduce}
                  />
                );
              })}
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3"
            >
              {[
                {
                  k: "Escuta",
                  v: "Cada atendimento começa pela conversa — o que você quer, o que você vive, o que você sente.",
                },
                {
                  k: "Técnica",
                  v: "Procedimentos conduzidos com método, tempo e cuidado — sem atalhos que comprometam o resultado.",
                },
                {
                  k: "Tempo",
                  v: "Aqui ninguém tem pressa. O seu horário é seu, do começo ao fim, sem sobreposição.",
                },
              ].map((item) => (
                <div key={item.k} className="border-t border-[#3A2E22] pt-4">
                  <h3 className="font-[family-name:var(--font-display)] text-lg italic text-[#C8895A]">
                    {item.k}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8A994]">
                    {item.v}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const REVIEWS = [
  {
    name: "Mariana Lopes",
    detail: "Corte & coloração",
    rating: 5,
    text: "Saí do salão me reconhecendo no espelho pela primeira vez em anos. A consulta antes do corte fez toda a diferença — ela olhou pro meu fio, perguntou da minha rotina e propôs um corte que eu consigo manter sozinha em casa.",
  },
  {
    name: "Patrícia Andrade",
    detail: "Tratamento de reconstrução",
    rating: 5,
    text: "Cheguei com o cabelo bastante danificado de química. Em vez de me empurrar um pacote, recebi um diagnóstico honesto do que dava pra salvar e um plano com tempo certo. Em três sessões o fio voltou a ter brilho e movimento.",
  },
  {
    name: "Camila Ferreira",
    detail: "Escova para evento",
    rating: 5,
    text: "Fui para uma finalização de última hora e saí com o cabelo pronto que durou a noite toda sem pesar. O ambiente é calmo, sem fila, e o horário era só meu. Senti que o tempo foi bem gasto comigo, não com a pressa.",
  },
  {
    name: "Renata Moraes",
    detail: "Corte autorais",
    rating: 5,
    text: "Já troquei de salão várias vezes porque sempre saía com corte de revista que não era eu. Aqui foi diferente: escuta de verdade e um corte que combina com o meu rosto e com o meu jeito. Virei cliente.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="depoimentos"
      className="relative border-t border-[#3A2E22] bg-[#1C1712] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="mb-16 max-w-3xl">
          <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#C8895A]">
            Cap. 07 — Quem nos procura
          </span>
          <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-light leading-[1.05] tracking-[-0.02em] text-[#F2EBE0] sm:text-5xl lg:text-6xl">
            O que diz quem
            <span className="italic text-[#C8895A]"> já se sentou aqui</span>
          </h2>
          <div className="mt-5 flex items-center gap-3">
            <div className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4 fill-[#C8895A] text-[#C8895A]" />
              ))}
            </div>
            <span className="text-sm text-[#B8A994]">
              5,0 · avaliações de clientes atendidas no ateliê
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {REVIEWS.map((r, i) => (
            <motion.article
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="group relative flex flex-col rounded-sm border border-[#3A2E22] bg-[#14100C] p-7 transition-colors duration-300 hover:border-[#C8895A]/40 sm:p-9"
            >
              <Quote className="mb-5 h-7 w-7 text-[#C8895A]/40" aria-hidden="true" />
              <div className="mb-4 flex" aria-label={`${r.rating} de 5 estrelas`}>
                {Array.from({ length: r.rating }).map((_, s) => (
                  <Star key={s} className="h-4 w-4 fill-[#C8895A] text-[#C8895A]" />
                ))}
              </div>
              <p className="flex-1 text-[15px] leading-relaxed text-[#F2EBE0]/90">
                &ldquo;{r.text}&rdquo;
              </p>
              <div className="mt-6 border-t border-[#3A2E22] pt-5">
                <p className="font-[family-name:var(--font-display)] text-lg text-[#F2EBE0]">
                  {r.name}
                </p>
                <p className="mt-0.5 text-[13px] uppercase tracking-[0.14em] text-[#C8895A]/80">
                  {r.detail}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

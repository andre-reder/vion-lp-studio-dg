import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { Phone, MapPin, Globe, ArrowRight, Clock } from "lucide-react";

function MagneticButton({
  children,
  href,
}: {
  children: React.ReactNode;
  href: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 250, damping: 18 });
  const sy = useSpring(y, { stiffness: 250, damping: 18 });

  const onMove = (e: React.MouseEvent) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * 0.3);
    y.set((e.clientY - (r.top + r.height / 2)) * 0.3);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ x: sx, y: sy }}
      className="group inline-flex items-center gap-3 rounded-full bg-[#C8895A] px-8 py-4 text-base font-semibold text-[#14100C] transition-shadow duration-300 hover:shadow-[0_18px_50px_-12px_rgba(200,137,90,0.7)] cursor-pointer"
    >
      {children}
    </motion.a>
  );
}

export default function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section
      id="contato"
      className="relative overflow-hidden border-t border-[#3A2E22] bg-[#1C1712] py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 60% at 80% 10%, rgba(200,137,90,0.10), transparent 60%)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left — invitation + contacts */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.6 }}
              className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#C8895A]"
            >
              Cap. 09 — O convite
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-4 font-[family-name:var(--font-display)] text-4xl font-light leading-[1.02] tracking-[-0.02em] text-[#F2EBE0] sm:text-5xl lg:text-6xl"
            >
              Que tal a sua história
              <span className="italic text-[#C8895A]"> ser a próxima?</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-6 max-w-lg text-base leading-relaxed text-[#B8A994]"
            >
              Reserve um horário para conversar sobre o que você quer. Sem
              compromisso, sem pressão — só uma conversa sobre como podemos
              cuidar de você.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-8 flex flex-col gap-6"
            >
              <MagneticButton href="tel:+5512988473273">
                <Phone className="h-5 w-5" />
                (12) 98847-3273
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <a
                  href="https://www.facebook.com/108533318592374"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 rounded-sm border border-[#3A2E22] bg-[#14100C] p-5 transition-colors duration-300 hover:bg-[#241D16] cursor-pointer"
                >
                  <Globe className="mt-0.5 h-5 w-5 shrink-0 text-[#C8895A]" />
                  <div>
                    <p className="text-sm font-medium text-[#F2EBE0]">Facebook</p>
                    <p className="mt-0.5 text-[13px] text-[#B8A994]">
                      Studio DG · acompanhe
                    </p>
                  </div>
                </a>
                <div className="flex items-start gap-3 rounded-sm border border-[#3A2E22] bg-[#14100C] p-5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C8895A]" />
                  <div>
                    <p className="text-sm font-medium text-[#F2EBE0]">São José dos Campos</p>
                    <p className="mt-0.5 text-[13px] text-[#B8A994]">
                      São Paulo · Brasil
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-sm border border-[#3A2E22] bg-[#14100C] p-5 sm:col-span-2">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C8895A]" />
                  <div>
                    <p className="text-sm font-medium text-[#F2EBE0]">Atendimento por hora marcada</p>
                    <p className="mt-0.5 text-[13px] text-[#B8A994]">
                      Combine seu horário pelo telefone para garantir atenção
                      dedicada, sem sobreposição.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="rounded-sm border border-[#3A2E22] bg-[#14100C] p-7 sm:p-9"
          >
            <h3 className="font-[family-name:var(--font-display)] text-2xl font-light text-[#F2EBE0]">
              Peça uma conversa
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#B8A994]">
              Conte o que você procura. Retornamos para combinar o melhor horário.
            </p>

            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mt-8 rounded-sm border border-[#C8895A]/40 bg-[#C8895A]/10 p-6 text-center"
              >
                <p className="font-[family-name:var(--font-display)] text-xl text-[#F2EBE0]">
                  Recebido. Obrigado!
                </p>
                <p className="mt-2 text-sm text-[#B8A994]">
                  Em breve entraremos em contato pelo telefone informado.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} className="mt-7 flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <label htmlFor="nome" className="text-[12px] uppercase tracking-[0.14em] text-[#B8A994]">
                    Nome
                  </label>
                  <input
                    id="nome"
                    name="nome"
                    required
                    autoComplete="name"
                    className="rounded-sm border border-[#3A2E22] bg-[#1C1712] px-4 py-3 text-sm text-[#F2EBE0] outline-none transition-colors duration-200 placeholder:text-[#B8A994]/50 focus:border-[#C8895A]"
                    placeholder="Como podemos te chamar?"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="telefone" className="text-[12px] uppercase tracking-[0.14em] text-[#B8A994]">
                    Telefone
                  </label>
                  <input
                    id="telefone"
                    name="telefone"
                    type="tel"
                    required
                    autoComplete="tel"
                    className="rounded-sm border border-[#3A2E22] bg-[#1C1712] px-4 py-3 text-sm text-[#F2EBE0] outline-none transition-colors duration-200 placeholder:text-[#B8A994]/50 focus:border-[#C8895A]"
                    placeholder="(12) 90000-0000"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="mensagem" className="text-[12px] uppercase tracking-[0.14em] text-[#B8A994]">
                    O que você procura?
                  </label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    rows={4}
                    className="resize-none rounded-sm border border-[#3A2E22] bg-[#1C1712] px-4 py-3 text-sm text-[#F2EBE0] outline-none transition-colors duration-200 placeholder:text-[#B8A994]/50 focus:border-[#C8895A]"
                    placeholder="Conte um pouco sobre o que deseja — corte, cor, tratamento…"
                  />
                </div>
                <button
                  type="submit"
                  className="group mt-2 inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#C8895A]/60 bg-[#C8895A]/10 px-6 py-3.5 text-sm font-semibold text-[#F2EBE0] transition-colors duration-300 hover:bg-[#C8895A] hover:text-[#14100C] cursor-pointer"
                >
                  Enviar pedido
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

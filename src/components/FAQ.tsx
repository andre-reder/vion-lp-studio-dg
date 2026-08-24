import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const FAQS = [
  {
    q: "Como faço para agendar um horário?",
    a: "O agendamento é feito pelo telefone (12) 98847-3273 ou pelo formulário de contato aqui na página. Como atendemos por hora marcada, é importante combinar o horário com antecedência para garantir a sua reserva sem sobreposição.",
  },
  {
    q: "Vocês atendem com hora marcada ou por ordem de chegada?",
    a: "Sempre com hora marcada. Esse é um dos pilares do nosso atendimento: o seu horário é seu, do começo ao fim. Assim garantimos tempo dedicado e sem pressa para cada pessoa.",
  },
  {
    q: "Qual é a forma de pagamento aceita?",
    a: "Aceitamos as principais formas de pagamento da região — dinheiro, cartões de débito e crédito, e PIX. Para procedimentos mais longos ou combinados, combinamos o pagamento no final do atendimento.",
  },
  {
    q: "Preciso levar alguma referência?",
    a: "Ajuda, mas não é obrigatório. Se você tiver fotos do que gosta, traga — isso acelera a conversa. Mesmo sem referência, fazemos o diagnóstico e a proposta juntos, a partir do seu rosto, do seu fio e da sua rotina.",
  },
  {
    q: "Fazem atendimento a domicílio?",
    a: "O atendimento é realizado no ateliê, onde controlamos luz, higiene e condições do procedimento. Eventualmente avaliamos casos especiais — converse conosco para verificar a possibilidade.",
  },
  {
    q: "Tem estacionamento próximo?",
    a: "Há opções de estacionamento e vagas na rua nas proximidades do ateliê, em São José dos Campos. Ao agendar, podemos indicar os pontos mais convenientes para você chegar com tranquilidade.",
  },
];

function Item({
  q,
  a,
  open,
  onToggle,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-[#3A2E22]">
      <button
        onClick={onToggle}
        aria-expanded={open}
        className="group flex w-full items-center justify-between gap-6 py-6 text-left cursor-pointer"
      >
        <span className="font-[family-name:var(--font-display)] text-xl font-light text-[#F2EBE0] transition-colors duration-300 group-hover:text-[#C8895A] sm:text-2xl">
          {q}
        </span>
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#3A2E22] text-[#C8895A] transition-colors duration-300 group-hover:border-[#C8895A]/50"
        >
          <Plus className="h-4 w-4" />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <p className="max-w-2xl pb-7 text-base leading-relaxed text-[#B8A994]">
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="relative border-t border-[#3A2E22] bg-[#14100C] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7 }}
              className="md:sticky md:top-24"
            >
              <span className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#C8895A]">
                Cap. 08 — Dúvidas
              </span>
              <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-light leading-tight text-[#F2EBE0] sm:text-4xl">
                Perguntas
                <span className="italic text-[#C8895A]"> frequentes</span>
              </h2>
              <div className="mt-5 h-px w-16 bg-[#3A2E22]" />
              <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#B8A994]">
                Não encontrou a sua resposta? É só chamar pelo telefone —
                respondemos com prazer.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-10% 0px" }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.06 } },
            }}
            className="md:col-span-8"
          >
            <div className="border-t border-[#3A2E22]">
              {FAQS.map((f, i) => (
                <motion.div
                  key={i}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
                    },
                  }}
                >
                  <Item
                    q={f.q}
                    a={f.a}
                    open={open === i}
                    onToggle={() => setOpen(open === i ? null : i)}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

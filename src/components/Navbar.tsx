import { useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Phone, Menu, X } from "lucide-react";

const LINKS = [
  { label: "Manifesto", href: "#manifesto" },
  { label: "Serviços", href: "#servicos" },
  { label: "Ofício", href: "#diferenciais" },
  { label: "Processo", href: "#processo" },
  { label: "Ateliê", href: "#atelie" },
  { label: "Quem chega", href: "#depoimentos" },
  { label: "Dúvidas", href: "#faq" },
];

export default function Navbar() {
  const { scrollY } = useScroll();
  const bg = useTransform(
    scrollY,
    [0, 120],
    ["rgba(20,16,12,0.55)", "rgba(20,16,12,0.92)"]
  );
  const borderOpacity = useTransform(scrollY, [0, 120], [0, 1]);
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      style={{ backgroundColor: bg }}
      className="sticky top-0 z-50 w-full border-b backdrop-blur-md"
    >
      <motion.div
        style={{ opacity: borderOpacity }}
        className="absolute inset-x-0 bottom-0 h-px bg-[#3A2E22]"
      />
      <nav className="mx-auto flex max-w-7xl items-center gap-4 px-5 py-4 sm:px-8 lg:gap-7 lg:px-12">
        <a
          href="#top"
          className="group flex shrink-0 items-baseline gap-2 cursor-pointer"
          aria-label="Studio DG — início"
        >
          <span className="font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[#F2EBE0]">
            Studio
          </span>
          <span className="font-[family-name:var(--font-display)] text-xl font-semibold italic text-[#C8895A]">
            DG
          </span>
        </a>

        <ul className="hidden min-w-0 flex-1 items-center gap-7 lg:flex">
          {LINKS.map((l) => (
            <li key={l.href} className="shrink-0">
              <a
                href={l.href}
                className="group relative text-[12px] font-medium uppercase tracking-[0.14em] text-[#F2EBE0]/85 transition-colors hover:text-[#F2EBE0] cursor-pointer sm:text-[13px]"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-[#C8895A] transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex flex-1 items-center justify-end gap-3 lg:flex-none">
          <a
            href="tel:+5512988473273"
            className="flex shrink-0 items-center gap-2 rounded-full border border-[#C8895A]/50 bg-[#C8895A]/10 px-3 py-2 text-[12px] font-medium text-[#F2EBE0] transition-colors hover:bg-[#C8895A]/20 cursor-pointer sm:px-4 sm:text-[13px]"
            aria-label="Agendar pelo telefone"
          >
            <Phone className="h-3.5 w-3.5 text-[#C8895A]" />
            Agendar
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            aria-controls="navbar-mobile-menu"
            className="flex shrink-0 items-center justify-center rounded-full border border-[#C8895A]/50 bg-[#C8895A]/10 p-2 text-[#F2EBE0] transition-colors hover:bg-[#C8895A]/20 cursor-pointer lg:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            id="navbar-mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-[#3A2E22]/60 lg:hidden"
          >
            {LINKS.map((l) => (
              <li key={l.href} className="border-b border-[#3A2E22]/40 last:border-b-0">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block px-5 py-3 text-[13px] font-medium uppercase tracking-[0.14em] text-[#F2EBE0]/85 transition-colors hover:bg-[#C8895A]/10 hover:text-[#F2EBE0] cursor-pointer sm:px-8"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

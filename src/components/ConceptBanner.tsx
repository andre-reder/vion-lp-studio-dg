import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Info } from "lucide-react";

export default function ConceptBanner() {
  const [open, setOpen] = useState(false);
  const [nearBottom, setNearBottom] = useState(false);

  useEffect(() => {
    try {
      if (!sessionStorage.getItem("dg_concept_closed")) setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onScroll = () => {
      const remaining =
        document.documentElement.scrollHeight -
        (window.scrollY + window.innerHeight);
      setNearBottom(remaining < 220);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  const close = () => {
    setOpen(false);
    try {
      sessionStorage.setItem("dg_concept_closed", "1");
    } catch {
      /* ignore */
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{
            opacity: nearBottom ? 0 : 1,
            y: nearBottom ? 24 : 0,
            scale: nearBottom ? 0.96 : 1,
            pointerEvents: nearBottom ? "none" : "auto",
          }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 220, damping: 26 }}
          aria-hidden={nearBottom}
          className="fixed bottom-4 right-4 z-[60] flex max-w-[320px] items-start gap-3 rounded-lg border border-[#3A2E22] bg-[#1A130E]/95 p-4 shadow-2xl backdrop-blur-sm"
          role="note"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#C8895A]" aria-hidden="true" />
          <p className="text-[12px] leading-relaxed text-[#F2EBE0]/85">
            Proposta conceitual não oficial. Conteúdo e dados podem ser fictícios e
            devem ser confirmados antes da publicação.
          </p>
          <button
            onClick={close}
            aria-label="Fechar aviso"
            className="ml-1 -mt-1 -mr-1 rounded p-1 text-[#F2EBE0]/60 transition-colors hover:text-[#F2EBE0] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

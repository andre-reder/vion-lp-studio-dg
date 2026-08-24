import { Phone, Globe, MapPin, ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-[#3A2E22] bg-[#14100C] py-14">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="flex items-baseline gap-2 cursor-pointer">
              <span className="font-[family-name:var(--font-display)] text-2xl font-semibold text-[#F2EBE0]">
                Studio
              </span>
              <span className="font-[family-name:var(--font-display)] text-2xl font-semibold italic text-[#C8895A]">
                DG
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#B8A994]">
              Um ateliê de beleza em São José dos Campos onde cada atendimento é
              tratado como ofício — escuta, técnica e tempo dedicado a quem se
              senta na nossa cadeira.
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#C8895A]">
              Contato
            </h3>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-[#B8A994]">
              <li>
                <a
                  href="tel:+5512988473273"
                  className="flex items-center gap-3 transition-colors hover:text-[#F2EBE0] cursor-pointer"
                >
                  <Phone className="h-4 w-4 text-[#C8895A]" />
                  (12) 98847-3273
                </a>
              </li>
              <li>
                <a
                  href="https://www.facebook.com/108533318592374"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 transition-colors hover:text-[#F2EBE0] cursor-pointer"
                >
                  <Globe className="h-4 w-4 text-[#C8895A]" />
                  Facebook · Studio DG
                </a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[#C8895A]" />
                São José dos Campos · SP
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.32em] text-[#C8895A]">
              Navegação
            </h3>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-[#B8A994] md:grid-cols-1">
              {[
                ["Manifesto", "#manifesto"],
                ["Serviços", "#servicos"],
                ["Processo", "#processo"],
                ["Ateliê", "#atelie"],
                ["Dúvidas", "#faq"],
              ].map(([l, h]) => (
                <li key={h}>
                  <a
                    href={h}
                    className="transition-colors hover:text-[#F2EBE0] cursor-pointer"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#3A2E22] pt-6 sm:flex-row sm:items-center">
          <p className="text-[12px] text-[#B8A994]/70">
            © {new Date().getFullYear()} Studio DG · Proposta conceitual. Conteúdo
            ilustrativo.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] text-[#B8A994] transition-colors hover:text-[#F2EBE0] cursor-pointer"
          >
            Voltar ao topo
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </footer>
  );
}

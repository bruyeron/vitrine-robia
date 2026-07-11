import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "../lib/utils";
import RobiaLogo from "../assets/logo_snom.png"

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return scrolled;
}

const NAV_LINKS = ["Produit", "Tarifs", "Cas d'usage", "Blog"] as const;

export function Navbar() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#F0FDFA]/50 backdrop-blur-xl border-b border-teal-100 shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center">
          <img className="h-9 w-auto" src={RobiaLogo} alt="Logo Robia" />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href="#"
              className="
                px-4 py-2
                rounded-full
                text-sm font-medium
                text-slate-600
                transition-all duration-300 ease-out
                hover:bg-[#F97316]/80
                hover:text-[#1E293B]
                hover:shadow-lg
                hover:shadow-orange-500/20
              "
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href="#"
            className="text-sm font-medium text-slate-600 hover:text-[#1E293B] transition-colors px-4 py-2"
          >
            Connexion
          </a>
          <a
            href="#tarifs"
            className="text-sm font-semibold text-[#1E293B] bg-[#F97316]/80 hover:bg-[#F97316]/50 transition-colors px-5 py-2.5 rounded-xl shadow-sm shadow-[#F97316]/20"
          >
            Commencer gratuitement
          </a>
        </div>

        <button
          className="md:hidden text-slate-700"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#F0FDFA] border-t border-teal-100 px-6 py-6 flex flex-col gap-5">
          {NAV_LINKS.map((item) => (
            <a
              key={item}
              href="#"
              className="text-base font-medium text-slate-700"
              onClick={() => setOpen(false)}
            >
              {item}
            </a>
          ))}
          <a
            href="#tarifs"
            className="text-base font-semibold text-white bg-[#F97316]/80 px-5 py-3 rounded-xl text-center"
            onClick={() => setOpen(false)}
          >
            Commencer gratuitement
          </a>
        </div>
      )}
    </header>
  );
}

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";

const navLinks = [
  { name: "Inicio", id: "inicio" },
  { name: "Sobre mí", id: "sobre-mi" },
  { name: "Habilidades", id: "habilidades" },
  { name: "Proyectos", id: "proyectos" },
  { name: "Experiencia", id: "experiencia" },
  { name: "Contacto", id: "contacto" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  // Bloquea el scroll en móvil y cierra el menú si se pasa a pantalla grande
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  // Detecta la sección visible en pantalla
  useEffect(() => {
    const sections = navLinks.map((link) => document.getElementById(link.id));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-80px 0px -50% 0px",
        threshold: 0,
      }
    );

    sections.forEach((section) => {
      if (section) observer.observe(section);
    });

    return () => {
      sections.forEach((section) => {
        if (section) observer.unobserve(section);
      });
    };
  }, []);

  return (
    <>
      <nav className="fixed top-0 left-0 z-50 w-full h-20 bg-[#1E293B]/90 backdrop-blur-md border-b border-slate-700/70 transition-colors">
        <div className="max-w-7xl px-6 sm:px-10 lg:px-16 h-full mx-auto flex items-center justify-between">
          {/* Logo */}
          <a
            href="#inicio"
            onClick={() => setMenuOpen(false)}
            className="flex items-center gap-3 group"
          >
            <Image
              src="/images/logo2.svg"
              alt="Logo Alfredo Sánchez"
              width={44}
              height={44}
              className="transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-['Sora',sans-serif] text-xl font-semibold text-slate-200 tracking-tight">
              A.Sanchez
            </span>
          </a>

          {/* Navegación Escritorio */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex gap-7">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    href={`#${link.id}`}
                    key={link.name}
                    className={`relative font-['Inter',sans-serif] text-base transition-colors duration-300 ${
                      isActive
                        ? "text-[#3B82F6] font-semibold"
                        : "text-[#CBD5E1] hover:text-[#3B82F6]"
                    }`}
                  >
                    {link.name}
                    <span
                      className={`absolute left-0 -bottom-2 h-0.5 bg-[#3B82F6] rounded-full transition-all duration-300 ${
                        isActive ? "w-full opacity-100" : "w-0 opacity-0"
                      }`}
                    />
                  </a>
                );
              })}
            </div>

            <a
              href="/CV_Geovanni Alfredo Sánchez Chaves.pdf"
              download
              className="flex items-center justify-center w-23 h-11 rounded-lg border border-[#3B82F6] font-['Inter',sans-serif] text-[15px] font-semibold text-[#3B82F6] transition-all duration-300 hover:bg-[#3B82F6] hover:text-white active:scale-95"
            >
              CV
            </a>
          </div>

          {/* Botón Hamburguesa Móvil */}
          <button
            type="button"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 rounded-lg text-[#CBD5E1] hover:text-[#3B82F6] hover:bg-slate-800/60 transition-colors text-3xl"
          >
            {menuOpen ? <HiOutlineXMark /> : <HiOutlineBars3 />}
          </button>
        </div>
      </nav>

      {/* Overlay oscuro detrás del menú móvil */}
      <div
        onClick={() => setMenuOpen(false)}
        className={`fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-xs lg:hidden transition-opacity duration-300 ${
          menuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Menú Desplegable Móvil */}
      <div
        className={`fixed top-20 left-0 z-40 w-full bg-[#1E293B] border-b border-slate-700 shadow-2xl lg:hidden transition-all duration-300 ${
          menuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="flex flex-col px-6 py-5 gap-1">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className={`py-3 px-3 rounded-lg font-['Inter',sans-serif] text-base transition-colors ${
                  isActive
                    ? "bg-slate-800/80 text-[#3B82F6] font-semibold"
                    : "text-[#CBD5E1] hover:bg-slate-800/40 hover:text-[#3B82F6]"
                }`}
              >
                {link.name}
              </a>
            );
          })}

          <a
            href="/CV_Geovanni Alfredo Sánchez Chaves.pdf"
            download
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex items-center justify-center h-12 rounded-lg border border-[#3B82F6] font-['Inter',sans-serif] text-[#3B82F6] font-semibold hover:bg-[#3B82F6] hover:text-white transition-colors duration-300"
          >
            Descargar CV
          </a>
        </div>
      </div>
    </>
  );
}
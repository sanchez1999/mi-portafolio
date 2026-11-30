"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { FaCalendarDays, FaLocationDot, FaGraduationCap } from "react-icons/fa6";
import {
  FaCode,
  FaFolderOpen,
  FaLaptopCode,
  FaBullseye,
  FaArrowRight,
} from "react-icons/fa";

export default function About() {
  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 20,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="sobre-mi"
      className="w-full min-h-screen pt-26 pb-12 flex items-center"
    >
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-[38%_62%] items-center gap-10 lg:gap-12">
        {/* Columna Izquierda: Foto y Tarjetas de Datos */}
        <div className="flex flex-col items-center lg:items-start">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-70 h-70 sm:w-88 sm:h-88 lg:w-100 lg:h-100"
          >
            <Image
              src="/images/mi-foto.png"
              alt="Alfredo Sánchez"
              width={400}
              height={400}
              className="w-full h-full rounded-xl object-cover object-top border border-slate-700/60 shadow-xl"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="mt-6 grid grid-cols-3 gap-3 w-full max-w-70 sm:max-w-88 lg:max-w-100"
          >
            <div className="h-32 rounded-xl bg-[#1E293B] border border-slate-700/50 flex flex-col items-center justify-between py-4 px-2 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#3B82F6]/50 hover:shadow-[0_10px_25px_rgba(59,130,246,0.18)]">
              <FaCalendarDays size={22} className="text-[#3B82F6]" />
              <span className="font-['Sora',sans-serif] text-base sm:text-lg font-semibold text-slate-200">
                27 años
              </span>
              <span className="font-['Inter',sans-serif] text-xs sm:text-sm text-slate-400">
                Edad
              </span>
            </div>

            <div className="h-32 rounded-xl bg-[#1E293B] border border-slate-700/50 flex flex-col items-center justify-between py-4 px-2 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#3B82F6]/50 hover:shadow-[0_10px_25px_rgba(59,130,246,0.18)]">
              <FaLocationDot size={22} className="text-[#3B82F6]" />
              <span className="font-['Sora',sans-serif] text-base sm:text-lg font-semibold text-slate-200">
                Turrialba
              </span>
              <span className="font-['Inter',sans-serif] text-xs sm:text-sm text-slate-400">
                Ubicación
              </span>
            </div>

            <div className="h-32 rounded-xl bg-[#1E293B] border border-slate-700/50 flex flex-col items-center justify-between py-4 px-2 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-[#3B82F6]/50 hover:shadow-[0_10px_25px_rgba(59,130,246,0.18)]">
              <FaGraduationCap size={22} className="text-[#3B82F6]" />
              <span className="w-full text-center font-['Sora',sans-serif] text-xs sm:text-sm font-semibold text-slate-200 leading-tight">
                Informática Empresarial
              </span>
              <span className="font-['Inter',sans-serif] text-xs sm:text-sm text-slate-400">
                UCR
              </span>
            </div>
          </motion.div>
        </div>

        {/* Columna Derecha: Descripción y Métricas */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.15,
              },
            },
          }}
        >
          <div>
            <motion.p
              className="font-['Inter',sans-serif] text-sm sm:text-base font-semibold tracking-wider text-[#3B82F6]"
              variants={itemVariants}
            >
              SOBRE MÍ
            </motion.p>

            <motion.h2
              className="mt-1 font-['Sora',sans-serif] text-3xl lg:text-4xl font-bold text-slate-100"
              variants={itemVariants}
            >
              Conociendo un poco sobre mí
            </motion.h2>

            <motion.hr
              className="w-16 md:w-20 border-t-4 border-[#3B82F6] my-4 rounded-full"
              variants={itemVariants}
            />

            <motion.p
              className="mt-4 font-['Inter',sans-serif] text-base lg:text-lg leading-relaxed text-[#CBD5E1]"
              variants={itemVariants}
            >
              Soy egresado de Informática Empresarial en la Universidad de Costa
              Rica, apasionado por la creación de soluciones tecnológicas que
              conecten la ingeniería de software con los objetivos del negocio.
              Cuento con experiencia en desarrollo full stack, bases de datos y
              arquitecturas modernas.
            </motion.p>

            <motion.p
              className="mt-4 font-['Inter',sans-serif] text-base lg:text-lg leading-relaxed text-[#CBD5E1]"
              variants={itemVariants}
            >
              Me caracterizo por mi iniciativa, liderazgo colaborativo y
              facilidad para coordinar equipos hacia metas claras. Disfruto
              enfrentar retos técnicos y estratégicos que impulsen la mejora
              continua.
            </motion.p>
          </div>

          <motion.div variants={itemVariants}>
            <a
              href="#experiencia"
              className="mt-8 w-full sm:w-64 h-13 flex items-center justify-center gap-2 rounded-lg border border-[#3B82F6] font-['Inter',sans-serif] text-base font-semibold text-[#3B82F6] transition-all duration-300 hover:bg-[#3B82F6] hover:text-white hover:-translate-y-1 active:translate-y-0"
            >
              <span>Conoce mi experiencia</span>
              <FaArrowRight size={16} />
            </a>
          </motion.div>

          {/* Indicadores / Métricas */}
          <motion.div
            className="mt-10 pt-6 border-t border-slate-800 grid grid-cols-2 lg:grid-cols-4 gap-6"
            variants={itemVariants}
          >
            <div className="flex flex-col items-start lg:border-r lg:border-slate-800 pr-4 transition-transform duration-300 hover:-translate-y-1">
              <FaCode size={22} className="text-[#3B82F6]" />
              <span className="mt-2 font-['Sora',sans-serif] text-2xl sm:text-3xl font-bold text-slate-100">
                6+
              </span>
              <span className="mt-1 font-['Inter',sans-serif] text-xs sm:text-sm text-slate-400">
                Años programando y creando software.
              </span>
            </div>

            <div className="flex flex-col items-start lg:border-r lg:border-slate-800 pr-4 transition-transform duration-300 hover:-translate-y-1">
              <FaFolderOpen size={22} className="text-[#3B82F6]" />
              <span className="mt-2 font-['Sora',sans-serif] text-2xl sm:text-3xl font-bold text-slate-100">
                10+
              </span>
              <span className="mt-1 font-['Inter',sans-serif] text-xs sm:text-sm text-slate-400">
                Proyectos completados.
              </span>
            </div>

            <div className="flex flex-col items-start lg:border-r lg:border-slate-800 pr-4 transition-transform duration-300 hover:-translate-y-1">
              <FaLaptopCode size={22} className="text-[#3B82F6]" />
              <span className="mt-2 font-['Sora',sans-serif] text-2xl sm:text-3xl font-bold text-slate-100">
                20+
              </span>
              <span className="mt-1 font-['Inter',sans-serif] text-xs sm:text-sm text-slate-400">
                Tecnologías y herramientas aplicadas.
              </span>
            </div>

            <div className="flex flex-col items-start transition-transform duration-300 hover:-translate-y-1">
              <FaBullseye size={22} className="text-[#3B82F6]" />
              <span className="mt-2 font-['Sora',sans-serif] text-2xl sm:text-3xl font-bold text-slate-100">
                100%
              </span>
              <span className="mt-1 font-['Inter',sans-serif] text-xs sm:text-sm text-slate-400">
                Comprometido con la calidad y mejora.
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
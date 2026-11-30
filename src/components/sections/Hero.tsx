"use client";

import Image from "next/image";
import { motion, Variants } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiDownload } from "react-icons/fi";
import { MdEmail } from "react-icons/md";

export default function Hero() {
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
      id="inicio"
      className="w-full min-h-screen flex items-center pt-20"
    >
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-12 grid grid-cols-1 md:grid-cols-[55%_45%] items-center gap-10">
        {/* Columna Izquierda: Texto y CTA */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.18,
              },
            },
          }}
        >
          <motion.p
            className="font-['Sora',sans-serif] text-base md:text-lg lg:text-xl font-medium text-[#3B82F6]"
            variants={itemVariants}
          >
            Hola, soy
          </motion.p>

          <motion.h1
            className="mt-1 font-['Sora',sans-serif] text-4xl sm:text-5xl lg:text-6xl xl:text-[68px] font-bold leading-tight text-slate-100 sm:whitespace-nowrap"
            variants={itemVariants}
          >
            Alfredo Sánchez
          </motion.h1>

          <motion.h2
            className="mt-2 font-['Sora',sans-serif] text-2xl md:text-3xl font-semibold text-slate-300"
            variants={itemVariants}
          >
            Desarrollador Full Stack
          </motion.h2>

          <motion.hr
            className="w-16 md:w-20 border-t-4 border-[#3B82F6] my-4 rounded-full"
            variants={itemVariants}
          />

          <motion.p
            className="mt-5 max-w-xl font-['Inter',sans-serif] text-base md:text-lg leading-relaxed text-[#CBD5E1]"
            variants={itemVariants}
          >
            Egresado de Informática Empresarial en la Universidad de Costa Rica,
            enfocado en el desarrollo de software full stack, arquitectura de
            bases de datos y creación de soluciones digitales con impacto
            empresarial.
          </motion.p>

          {/* Botones de Acción */}
          <motion.div
            className="mt-8 flex flex-col sm:flex-row gap-4"
            variants={itemVariants}
          >
            <a
              href="#proyectos"
              className="flex items-center justify-center w-full sm:w-50 h-14 rounded-lg bg-[#3B82F6] font-['Inter',sans-serif] text-base font-semibold text-white transition-all duration-300 hover:bg-[#2563EB] hover:-translate-y-1 active:translate-y-0 shadow-lg shadow-blue-500/20"
            >
              Ver proyectos
            </a>

            <a
              href="/CV_Geovanni Alfredo Sánchez Chaves.pdf"
              download
              className="w-full sm:w-60 h-14 flex items-center justify-center gap-2 rounded-lg border border-[#3B82F6] font-['Inter',sans-serif] text-base font-semibold text-[#3B82F6] transition-all duration-300 hover:bg-[#3B82F6] hover:text-white hover:-translate-y-1 active:translate-y-0"
            >
              <FiDownload size={18} />
              <span>Descargar CV</span>
            </a>
          </motion.div>

          {/* Enlaces Sociales */}
          <motion.div
            className="mt-8 flex justify-center sm:justify-start items-center gap-8"
            variants={itemVariants}
          >
            <a
              href="https://github.com/sanchez1999"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub de Alfredo Sánchez"
              className="text-[#CBD5E1] transition-all duration-300 hover:text-[#3B82F6] hover:scale-110"
            >
              <FaGithub size={30} />
            </a>

            <a
              href="https://www.linkedin.com/in/alfredo-sanchez-chaves-9732a3259/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn de Alfredo Sánchez"
              className="text-[#CBD5E1] transition-all duration-300 hover:text-[#3B82F6] hover:scale-110"
            >
              <FaLinkedin size={30} />
            </a>

            <a
              href="mailto:sanchezalfredo590@gmail.com"
              aria-label="Enviar correo a Alfredo Sánchez"
              title="Enviar correo"
              className="text-[#CBD5E1] transition-all duration-300 hover:text-[#3B82F6] hover:scale-110"
            >
              <MdEmail size={30} />
            </a>
          </motion.div>
        </motion.div>

        {/* Columna Derecha: Imagen Hero */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="flex justify-center"
        >
          <div className="relative flex items-center justify-center w-70 h-70 md:w-96 md:h-96 lg:w-115 lg:h-115">
            <div className="absolute inset-0 rounded-full bg-[#3B82F6] blur-3xl opacity-25" />

            <Image
              src="/images/img-hero.png"
              alt="Alfredo Sánchez Chaves"
              width={460}
              height={460}
              priority
              className="relative w-full h-full rounded-full object-cover border-2 border-slate-700/60 shadow-2xl"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
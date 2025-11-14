import React, { useEffect, useState, useCallback } from "react";
import {
  IoChevronBack,
  IoChevronForward,
  IoPause,
  IoPlay,
} from "react-icons/io5";

interface Slide {
  id: number;
  title: React.ReactNode;
  text: React.ReactNode;
  button: string;
  link?: string;
  image: string;
}

const slides: Slide[] = [
  {
    id: 1,
    title: (
      <>
        LA MEJOR ATENCIÓN <br /> <strong>PARA TU SALUD</strong>
      </>
    ),
    text: (
      <>
        EL DR. JAIME LUMBÁN GUTIÉRREZ es un especialista dedicado al tratamiento
        de <strong>OÍDOS</strong>, <strong>NARIZ</strong> y{" "}
        <strong>GARGANTA</strong>.
      </>
    ),
    button: "VER MÁS DEL DR. LUMBÁN",
    link: "/perfil/",
    image: "/hero1.png",
  },
  {
    id: 2,
    title: (
      <>
        CIRUGÍA COSMÉTICA <br /> <strong>DE NARIZ</strong>
      </>
    ),
    text: (
      <>
        El Doctor Lumbán tiene más de 20 años de experiencia en este
        procedimiento cosmético, siempre a la vanguardia en técnicas para
        mejorar tu imagen y salud.
      </>
    ),
    button: "VER MÁS DE ESTE PROCEDIMIENTO",
    link: "/cosmetica-nariz/",
    image: "/hero2.png",
  },
  {
    id: 3,
    title: (
      <>
        ¿CONGESTIÓN NASAL? <br /> <strong>¿TOS Y DOLOR DE GARGANTA?</strong>
      </>
    ),
    text: (
      <>
        Estos síntomas podrían ser <strong>SINUSITIS</strong>.
      </>
    ),
    button: "VER MÁS DE ESTE PADECIMIENTO",
    link: "/congestion-nasal/",
    image: "/hero3.png",
  },
];

const HeroSlider: React.FC = () => {
  const [current, setCurrent] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const nextSlide = useCallback((): void => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setProgress(0);
    setCurrent((prev) => (prev + 1) % slides.length);
    setTimeout(() => setIsTransitioning(false), 700);
  }, [isTransitioning]);

  const prevSlide = useCallback((): void => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setProgress(0);
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
    setTimeout(() => setIsTransitioning(false), 700);
  }, [isTransitioning]);

  const goToSlide = useCallback(
    (index: number): void => {
      if (isTransitioning || index === current) return;
      setIsTransitioning(true);
      setProgress(0);
      setCurrent(index);
      setTimeout(() => setIsTransitioning(false), 700);
    },
    [current, isTransitioning]
  );

  const togglePlayPause = useCallback((): void => {
    setIsPlaying((prev) => !prev);
    if (!isPlaying) {
      setProgress(0);
    }
  }, [isPlaying]);

  // Auto-play con barra de progreso
  useEffect(() => {
    if (!isPlaying) return;

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + 100 / 70;
      });
    }, 100);

    const slideTimer = setInterval(() => {
      nextSlide();
    }, 7000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(slideTimer);
    };
  }, [isPlaying, nextSlide]);

  // Touch events para móvil
  const minSwipeDistance = 50;

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    } else if (isRightSwipe) {
      prevSlide();
    }
  };

  // Pausar auto-play al hacer hover (solo desktop)
  const handleMouseEnter = (): void => {
    if (window.innerWidth >= 768 && isPlaying) {
      setIsPlaying(false);
    }
  };

  const handleMouseLeave = (): void => {
    if (window.innerWidth >= 768 && !isPlaying) {
      setIsPlaying(true);
      setProgress(0);
    }
  };

  // Navegación con teclado
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prevSlide();
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        nextSlide();
      }
      if (e.key === " ") {
        e.preventDefault();
        togglePlayPause();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [nextSlide, prevSlide, togglePlayPause]);

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.92);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(50px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .hero-slide-active {
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .hero-text-active {
          animation: fadeInUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.15s forwards;
        }

        .hero-image-active {
          animation: fadeInScale 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.25s forwards;
        }

        /* Animación del botón */
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.02);
          }
        }

        .btn-pulse {
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>

      <section
        className="relative min-h-[600px] sm:min-h-[650px] md:min-h-[700px] lg:min-h-[750px] overflow-hidden bg-gradient-to-br from-[#7fc4e8]/10 via-white to-[#b8d85e]/5"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
        role="region"
        aria-label="Carrusel de información médica"
      >
        {/* Decoraciones de fondo */}
        <div className="absolute top-0 right-0 w-64 h-64 md:w-96 md:h-96 bg-[#7fc4e8]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 h-64 md:w-96 md:h-96 bg-[#b8d85e]/5 rounded-full blur-3xl" />

        {/* Slides */}
        {slides.map((slide: Slide, index: number) => {
          const isActive = index === current;

          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                isActive
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
              aria-hidden={!isActive}
            >
              <div
                className={`container mx-auto flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12 px-4 sm:px-6 md:px-12 lg:px-20 py-8 sm:py-12 md:py-16 lg:py-20 h-full ${
                  isActive ? "hero-slide-active" : ""
                }`}
              >
                {/* Contenido de texto */}
                <div
                  className={`flex-1 w-full text-center md:text-left space-y-4 sm:space-y-5 md:space-y-6 lg:space-y-8 ${
                    isActive ? "hero-text-active" : "opacity-0"
                  }`}
                >
                  <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-light text-gray-700 leading-tight">
                    {slide.title}
                  </h2>

                  <div className="w-20 sm:w-24 h-[3px] bg-gradient-to-r from-[#7fc4e8] via-[#b8d85e] to-[#5c9ec4] mx-auto md:mx-0 rounded-full" />

                  <div className="bg-gradient-to-r from-[#7fc4e8]/10 to-[#5c9ec4]/10 text-gray-700 font-medium p-4 sm:p-5 md:p-6 rounded-2xl max-w-full md:max-w-lg mx-auto md:mx-0 shadow-sm border border-[#7fc4e8]/20 backdrop-blur-sm">
                    <p className="text-sm sm:text-base md:text-lg leading-relaxed">
                      {slide.text}
                    </p>
                  </div>

                  <a
                    href={slide.link}
                    className="group bg-gradient-to-r from-[#7fc4e8] to-[#5c9ec4] text-white font-semibold px-5 sm:px-6 md:px-8 py-3 sm:py-3.5 md:py-4 rounded-xl hover:from-[#5c9ec4] hover:to-[#4a87a8] transition-all duration-300 inline-flex items-center gap-2 sm:gap-3 shadow-lg hover:shadow-xl transform hover:scale-105 active:scale-95 btn-pulse text-sm sm:text-base md:text-lg w-full md:w-auto justify-center"
                  >
                    <span>{slide.button}</span>
                    <svg
                      className="w-4 h-4 sm:w-5 sm:h-5 transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 7l5 5m0 0l-5 5m5-5H6"
                      />
                    </svg>
                  </a>
                </div>

                {/* Imagen */}
                <div
                  className={`flex-1 w-full flex justify-center md:justify-end mt-6 md:mt-0 ${
                    isActive ? "hero-image-active" : "opacity-0"
                  }`}
                >
                  <div className="relative max-w-[280px] sm:max-w-[320px] md:max-w-[380px] lg:max-w-[450px] w-full">
                    {/* Efecto de resplandor */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#7fc4e8]/20 to-[#5c9ec4]/20 rounded-full blur-2xl md:blur-3xl scale-110" />

                    <img
                      src={slide.image}
                      alt={`Imagen representativa del slide ${index + 1}`}
                      className="relative w-full h-auto object-contain drop-shadow-2xl transition-transform duration-700 hover:scale-105"
                      loading={index === 0 ? "eager" : "lazy"}
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}

        {/* Controles de navegación - Desktop */}
        <div className="hidden md:flex absolute inset-y-0 left-0 right-0 items-center justify-between px-4 lg:px-8 pointer-events-none z-20">
          <button
            onClick={prevSlide}
            disabled={isTransitioning}
            type="button"
            className="pointer-events-auto bg-white/95 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed rounded-full p-3 lg:p-4 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 group border-2 border-[#7fc4e8]/20"
            aria-label="Slide anterior"
          >
            <IoChevronBack className="w-5 h-5 lg:w-6 lg:h-6 text-[#7fc4e8] group-hover:text-[#5c9ec4] transition-colors" />
          </button>

          <button
            onClick={nextSlide}
            disabled={isTransitioning}
            type="button"
            className="pointer-events-auto bg-white/95 hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed rounded-full p-3 lg:p-4 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-110 active:scale-95 group border-2 border-[#7fc4e8]/20"
            aria-label="Siguiente slide"
          >
            <IoChevronForward className="w-5 h-5 lg:w-6 lg:h-6 text-[#7fc4e8] group-hover:text-[#5c9ec4] transition-colors" />
          </button>
        </div>

        {/* Controles inferiores */}
        <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 flex items-center gap-3 sm:gap-4 md:gap-6 z-20">
          {/* Indicadores */}
          <div
            className="flex gap-2 sm:gap-2.5"
            role="tablist"
            aria-label="Navegación de slides"
          >
            {slides.map((_: Slide, i: number) => (
              <button
                key={i}
                onClick={() => goToSlide(i)}
                disabled={isTransitioning}
                type="button"
                className={`transition-all duration-300 rounded-full disabled:cursor-not-allowed ${
                  i === current
                    ? "w-8 sm:w-10 h-2.5 sm:h-3 bg-[#7fc4e8] shadow-lg"
                    : "w-2.5 sm:w-3 h-2.5 sm:h-3 bg-white/70 hover:bg-white hover:scale-125"
                }`}
                role="tab"
                aria-selected={i === current}
                aria-label={`Ir al slide ${i + 1}`}
              />
            ))}
          </div>

          {/* Botón play/pause */}
          <button
            onClick={togglePlayPause}
            type="button"
            className="bg-white/95 hover:bg-white rounded-full p-2 sm:p-2.5 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 active:scale-95 border-2 border-[#7fc4e8]/20"
            aria-label={isPlaying ? "Pausar carrusel" : "Reproducir carrusel"}
          >
            {isPlaying ? (
              <IoPause className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7fc4e8]" />
            ) : (
              <IoPlay className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#7fc4e8]" />
            )}
          </button>
        </div>

        {/* Barra de progreso */}
        {isPlaying && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#7fc4e8]/20 z-20">
            <div
              className="h-full bg-gradient-to-r from-[#7fc4e8] via-[#5c9ec4] to-[#b8d85e] transition-all duration-100 ease-linear shadow-sm"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}
      </section>
    </>
  );
};

export default HeroSlider;

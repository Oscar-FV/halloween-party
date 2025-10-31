"use client";

import type React from "react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Calendar,
  Clock,
  MapPin,
  Shirt,
  Ghost,
  Skull,
  Moon,
  Sparkles,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function HalloweenInvitation() {
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = (currentScrollY / maxScroll) * 100;

      setScrollY(currentScrollY);
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const heroTransform = `translateY(${scrollY * 0.5}px)`;
  const heroOpacity = Math.max(0, 1 - scrollY / 500);
  const moonTransform = `translateY(${scrollY * 0.15}px) scale(${
    1 + scrollY * 0.0005
  })`;

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div
          className="absolute top-10 right-10 md:top-20 md:right-20 w-24 h-24 md:w-40 md:h-40 bg-primary/40 rounded-full animate-pulse-glow"
          style={{ transform: moonTransform }}
        >
          <Moon className="w-full h-full text-primary/60" />
        </div>

        <div className="absolute top-20 left-10 w-48 h-48 md:w-64 md:h-64 bg-primary/30 rounded-full animate-pulse-glow blur-3xl" />
        <div
          className="absolute bottom-32 right-20 w-64 h-64 md:w-96 md:h-96 bg-primary/20 rounded-full animate-pulse-glow blur-3xl"
          style={{ animationDelay: "1.5s" }}
        />
        <div
          className="absolute top-1/2 left-1/4 w-32 h-32 md:w-48 md:h-48 bg-accent/20 rounded-full animate-pulse-glow blur-3xl"
          style={{ animationDelay: "3s" }}
        />

        {/* Fantasmas y calaveras distribuidos por toda la página */}
        {/* Sección superior */}
        <Ghost
          className="absolute top-[8%] left-[10%] w-10 h-10 md:w-12 md:h-12 text-foreground/20 animate-float"
          style={{ animationDelay: "0s" }}
        />
        <Ghost
          className="absolute top-[12%] right-[15%] w-12 h-12 md:w-16 md:h-16 text-foreground/15 animate-float-slow"
          style={{ animationDelay: "1s" }}
        />
        <Skull
          className="absolute top-[18%] left-[25%] w-8 h-8 md:w-10 md:h-10 text-foreground/25 animate-float"
          style={{ animationDelay: "2s" }}
        />

        {/* Sección media-superior */}
        <Ghost
          className="absolute top-[28%] right-[8%] w-9 h-9 md:w-11 md:h-11 text-foreground/18 animate-float"
          style={{ animationDelay: "1.5s" }}
        />
        <Skull
          className="absolute top-[35%] left-[12%] w-8 h-8 md:w-10 md:h-10 text-foreground/20 animate-float-slow"
          style={{ animationDelay: "2.5s" }}
        />
        <Ghost
          className="absolute top-[32%] right-[20%] w-10 h-10 md:w-12 md:h-12 text-foreground/16 animate-float-slow"
          style={{ animationDelay: "3s" }}
        />

        {/* Sección media */}
        <Ghost
          className="absolute top-[45%] left-[8%] w-11 h-11 md:w-13 md:h-13 text-foreground/22 animate-float"
          style={{ animationDelay: "0.8s" }}
        />
        <Skull
          className="absolute top-[52%] right-[12%] w-9 h-9 md:w-11 md:h-11 text-foreground/18 animate-float-slow"
          style={{ animationDelay: "1.8s" }}
        />
        <Ghost
          className="absolute top-[48%] left-[22%] w-8 h-8 md:w-10 md:h-10 text-foreground/15 animate-float"
          style={{ animationDelay: "2.2s" }}
        />

        {/* Sección media-inferior */}
        <Skull
          className="absolute top-[62%] left-[15%] w-10 h-10 md:w-12 md:h-12 text-foreground/20 animate-float"
          style={{ animationDelay: "1.2s" }}
        />
        <Ghost
          className="absolute top-[68%] right-[18%] w-9 h-9 md:w-11 md:h-11 text-foreground/17 animate-float-slow"
          style={{ animationDelay: "2.8s" }}
        />
        <Skull
          className="absolute top-[65%] right-[8%] w-8 h-8 md:w-10 md:h-10 text-foreground/19 animate-float"
          style={{ animationDelay: "3.5s" }}
        />

        {/* Sección inferior */}
        <Ghost
          className="absolute top-[78%] left-[10%] w-10 h-10 md:w-12 md:h-12 text-foreground/21 animate-float-slow"
          style={{ animationDelay: "0.5s" }}
        />
        <Ghost
          className="absolute top-[82%] right-[15%] w-11 h-11 md:w-13 md:h-13 text-foreground/16 animate-float"
          style={{ animationDelay: "1.7s" }}
        />
        <Skull
          className="absolute top-[88%] left-[20%] w-9 h-9 md:w-11 md:h-11 text-foreground/18 animate-float-slow"
          style={{ animationDelay: "2.3s" }}
        />
        <Ghost
          className="absolute top-[92%] right-[25%] w-8 h-8 md:w-10 md:h-10 text-foreground/14 animate-float"
          style={{ animationDelay: "3.2s" }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-8 md:py-12">
        <div
          className="relative text-center mb-12 md:mb-20 min-h-screen flex flex-col justify-center items-center"
          style={{
            transform: heroTransform,
            opacity: heroOpacity,
          }}
        >
          <div className="inline-block mb-4 md:mb-6">
            <div className="relative">
              <h1 className="font-halloween text-7xl md:text-9xl lg:text-[12rem] text-foreground tracking-tight text-balance animate-flicker">
                HALLOWEEN
              </h1>
              <div className="absolute -top-2 -right-2 md:-top-4 md:-right-4 w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24">
                <Ghost className="w-full h-full text-primary animate-float" />
              </div>
            </div>
          </div>

          <h2 className="text-3xl md:text-5xl lg:text-7xl font-bold text-primary mb-4 md:mb-6 text-balance">
            Fiesta de Disfraces
          </h2>

          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-balance px-4">
            Una noche de terror, misterio y diversión te espera.
            <br />
            ¿Te atreves a unirte?
          </p>

          <div className="mt-8 md:mt-12 animate-bounce">
            <Sparkles className="w-8 h-8 md:w-10 md:h-10 text-primary" />
          </div>
        </div>

        <ScrollReveal animation="slide-in-left">
          <div className="max-w-4xl mx-auto mb-16 md:mb-24 px-4">
            <div className="text-center mb-8 md:mb-12">
              <h2 className="font-halloween text-4xl md:text-6xl lg:text-7xl text-primary mb-4 md:mb-6">
                El Ritual
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                En la noche más oscura del año, cuando el velo entre mundos se
                hace más delgado, te invitamos a una experiencia que nunca
                olvidarás...
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 max-w-5xl mx-auto mb-16 md:mb-24 px-4">
          <ScrollReveal delay={0} animation="scale-in">
            <Card className="p-6 md:p-8 bg-card/80 backdrop-blur-sm border-2 border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 h-full">
              <div className="flex items-start gap-3 md:gap-4">
                <div className="p-2 md:p-3 bg-primary/20 rounded-lg shrink-0">
                  <Calendar className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs md:text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1 md:mb-2">
                    Fecha
                  </h3>
                  <p className="text-xl md:text-2xl lg:text-3xl font-bold text-card-foreground">
                    1 de Noviembre
                  </p>
                  <p className="text-base md:text-lg text-muted-foreground mt-1"></p>
                </div>
              </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={100} animation="scale-in">
            <Card className="p-6 md:p-8 bg-card/80 backdrop-blur-sm border-2 border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 h-full">
              <div className="flex items-start gap-3 md:gap-4">
                <div className="p-2 md:p-3 bg-primary/20 rounded-lg shrink-0">
                  <Clock className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs md:text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1 md:mb-2">
                    Hora
                  </h3>
                  <p className="text-xl md:text-2xl lg:text-3xl font-bold text-card-foreground">
                    9:00 PM
                  </p>
                  <p className="text-base md:text-lg text-muted-foreground mt-1">
                    Hasta la medianoche
                  </p>
                </div>
              </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={200} animation="scale-in">
            <Card className="p-6 md:p-8 bg-card/80 backdrop-blur-sm border-2 border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 h-full">
              <div className="flex items-start gap-3 md:gap-4">
                <div className="p-2 md:p-3 bg-primary/20 rounded-lg shrink-0">
                  <MapPin className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs md:text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1 md:mb-2">
                    Lugar
                  </h3>
                  <p className="text-xl md:text-2xl lg:text-3xl font-bold text-card-foreground">
                    La Mansión Embrujada
                  </p>
                  <p className="text-base md:text-lg text-muted-foreground mt-1">
                    Blas Escontría 220
                  </p>
                  <a
                    className="text-base md:text-lg text-muted-foreground mt-1"
                    href="https://www.google.com/maps/place/Blas+Escontr%C3%ADa+220,+De     +Tequisquiapan,+78250+San+Luis+Potos%C3%AD,+S.L.P./@22.14891,-100.9907561,20z/data=!4m6!3m5!1s0x842a98ad75aa600f:0xafa19d7f32a77811!8m2!3d22.1488445!4d-100.990768!16s%2Fg%2F11c1y5dl0h?entry=ttu&g_ep=EgoyMDI1MTAyOS4xIKXMDSoASAFQAw%3D%3D"
                  >
                    Ver en google maps
                  </a>
                </div>
              </div>
            </Card>
          </ScrollReveal>

          <ScrollReveal delay={300} animation="scale-in">
            <Card className="p-6 md:p-8 bg-card/80 backdrop-blur-sm border-2 border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 h-full">
              <div className="flex items-start gap-3 md:gap-4">
                <div className="p-2 md:p-3 bg-primary/20 rounded-lg shrink-0">
                  <Shirt className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs md:text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-1 md:mb-2">
                    Código de Vestuario
                  </h3>
                  <p className="text-xl md:text-2xl lg:text-3xl font-bold text-card-foreground">
                    Disfraz Obligatorio
                  </p>
                  <p className="text-base md:text-lg text-muted-foreground mt-1">
                    Cuanto más terrorífico, mejor
                  </p>
                </div>
              </div>
            </Card>
          </ScrollReveal>
        </div>

        <ScrollReveal animation="slide-in-left">
          <div className="max-w-4xl mx-auto mb-8 md:mb-12 px-4">
            <div className="text-center">
              <h2 className="font-halloween text-4xl md:text-6xl lg:text-7xl text-primary mb-4 md:mb-6">
                Tu Destino Aguarda
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8 md:mb-12">
                Las puertas de la mansión se abrirán solo para aquellos
                valientes que confirmen su asistencia. ¿Serás tú uno de los
                elegidos para vivir esta noche inolvidable?
              </p>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <div className="fixed top-0 left-0 w-full h-1 bg-border z-50">
        <div
          className="h-full bg-primary transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </div>
  );
}

function ScrollReveal({
  children,
  delay = 0,
  animation = "fade-in-up",
}: {
  children: React.ReactNode;
  delay?: number;
  animation?: "fade-in-up" | "slide-in-left" | "slide-in-right" | "scale-in";
}) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [delay]);

  const animationClass = {
    "fade-in-up": "translate-y-8",
    "slide-in-left": "-translate-x-8",
    "slide-in-right": "translate-x-8",
    "scale-in": "scale-95",
  }[animation];

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${
        isVisible
          ? "opacity-100 translate-y-0 translate-x-0 scale-100"
          : `opacity-0 ${animationClass}`
      }`}
    >
      {children}
    </div>
  );
}

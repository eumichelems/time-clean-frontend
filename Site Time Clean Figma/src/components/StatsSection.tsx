import { useState, useEffect, useRef } from "react";

export function StatsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [count1, setCount1] = useState(0);
  const [count2, setCount2] = useState(0);
  const [count3, setCount3] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    // Animação para +15 Anos
    const duration1 = 3000;
    const steps1 = 60;
    const increment1 = 17 / steps1;
    let current1 = 0;

    const timer1 = setInterval(() => {
      current1 += increment1;
      if (current1 >= 17) {
        setCount1(17);
        clearInterval(timer1);
      } else {
        setCount1(Math.floor(current1));
      }
    }, duration1 / steps1);

    // Animação para +100 Empresas
    const duration2 = 3000;
    const steps2 = 60;
    const increment2 = 100 / steps2;
    let current2 = 0;

    const timer2 = setInterval(() => {
      current2 += increment2;
      if (current2 >= 100) {
        setCount2(100);
        clearInterval(timer2);
      } else {
        setCount2(Math.floor(current2));
      }
    }, duration2 / steps2);

    // Animação para +250 Pontos
    const duration3 = 3000;
    const steps3 = 60;
    const increment3 = 250 / steps3;
    let current3 = 0;

    const timer3 = setInterval(() => {
      current3 += increment3;
      if (current3 >= 250) {
        setCount3(250);
        clearInterval(timer3);
      } else {
        setCount3(Math.floor(current3));
      }
    }, duration3 / steps3);

    return () => {
      clearInterval(timer1);
      clearInterval(timer2);
      clearInterval(timer3);
    };
  }, [isVisible]);

  return (
    <section
      id="estatisticas"
      ref={sectionRef}
      className="bg-white py-16 px-6"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {/* Stat 1 */}
          <div className="text-center">
            <div
              className="text-[#6ECF5A] mb-2"
              style={{
                fontSize: "clamp(3rem, 6vw, 4.5rem)",
                fontWeight: "700",
                fontFamily: "Poppins, system-ui, sans-serif",
                lineHeight: "1",
              }}
            >
              {count1}
            </div>
            <p
              className="text-[#0C3C5C]"
              style={{
                fontSize: "1.125rem",
                fontWeight: "500",
                fontFamily: "Inter, system-ui, sans-serif",
              }}
            >
              Anos
            </p>
          </div>

          {/* Stat 2 */}
          <div className="text-center">
            <div
              className="text-[#6ECF5A] mb-2"
              style={{
                fontSize: "clamp(3rem, 6vw, 4.5rem)",
                fontWeight: "700",
                fontFamily: "Poppins, system-ui, sans-serif",
                lineHeight: "1",
              }}
            >
              +{count2}
            </div>
            <p
              className="text-[#0C3C5C]"
              style={{
                fontSize: "1.125rem",
                fontWeight: "500",
                fontFamily: "Inter, system-ui, sans-serif",
              }}
            >
              Empresas sendo atendidas
            </p>
          </div>

          {/* Stat 3 */}
          <div className="text-center">
            <div
              className="text-[#6ECF5A] mb-2"
              style={{
                fontSize: "clamp(3rem, 6vw, 4.5rem)",
                fontWeight: "700",
                fontFamily: "Poppins, system-ui, sans-serif",
                lineHeight: "1",
              }}
            >
              +{count3}
            </div>
            <p
              className="text-[#0C3C5C]"
              style={{
                fontSize: "1.125rem",
                fontWeight: "500",
                fontFamily: "Inter, system-ui, sans-serif",
              }}
            >
              Pontos de atendimento diários
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
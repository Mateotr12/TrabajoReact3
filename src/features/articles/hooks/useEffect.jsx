import { useState, useEffect } from "react";

// Maneja el contador regresivo de la oferta
export function useContador(segundosIniciales) {
  const [tiempo, setTiempo] = useState(segundosIniciales);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setTiempo((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(intervalo); // cleanup al desmontar
  }, []);

  const formato = (seg) => {
    const h = String(Math.floor(seg / 3600)).padStart(2, "0");
    const m = String(Math.floor((seg % 3600) / 60)).padStart(2, "0");
    const s = String(seg % 60).padStart(2, "0");
    return `${h}:${m}:${s}`;
  };

  return formato(tiempo);
}
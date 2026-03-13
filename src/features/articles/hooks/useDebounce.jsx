import { useState, useEffect } from "react";

// Custom Hook genérico — retrasa la actualización de un valor
// hasta que el usuario deja de escribir por `delay` milisegundos.
// Uso: const valorRetrasado = useDebounce(valor, 400)
export function useDebounce(value, delay = 300) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer); // limpia si el valor cambia antes del delay
  }, [value, delay]);

  return debouncedValue;
}
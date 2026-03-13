import { useRef, useEffect } from "react";

// Retorna una ref para el input de búsqueda y hace foco automático al montar
export function useSearchRef() {
  const searchRef = useRef(null);

  useEffect(() => {
    searchRef.current?.focus();
  }, []);

  return searchRef;
}
import { useMemo } from "react";

export function useProductosFiltrados(productos, filtro, busqueda) {
  const productosFiltrados = useMemo(() => {
    return productos.filter((p) => {
      const coincideTag      = filtro === "Todos" || p.tag === filtro;
      const coincideBusqueda = p.nombre.toLowerCase().includes(busqueda.toLowerCase());
      return coincideTag && coincideBusqueda;
    });
  }, [productos, filtro, busqueda]);

  return productosFiltrados;
}
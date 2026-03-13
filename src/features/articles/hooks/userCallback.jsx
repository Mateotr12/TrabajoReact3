import { useCallback } from "react";

// Retorna una función estable para agregar al carrito sin recrearse en cada render
export function useAgregarCarrito(agregarFn, setSnackbar) {
  const agregarAlCarrito = useCallback((producto) => {
    agregarFn(producto.nombre);
    setSnackbar({ open: true, msg: `${producto.nombre} agregado 🛒`, severity: "success" });
  }, [agregarFn, setSnackbar]);

  return agregarAlCarrito;
}
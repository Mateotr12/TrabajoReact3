import { useState } from "react";
 
// Maneja el filtro activo, favoritos, búsqueda y snackbar
export function useOfferState() {
  const [filtro, setFiltro]       = useState("Todos");
  const [favoritos, setFavoritos] = useState([]);
  const [busqueda, setBusqueda]   = useState("");
  const [snackbar, setSnackbar]   = useState({ open: false, msg: "", severity: "success" });
 
  const toggleFavorito = (id) => {
    setFavoritos((prev) => {
      const esFav = prev.includes(id);
      setSnackbar({
        open: true,
        msg: esFav ? "Eliminado de favoritos" : "Agregado a favoritos ❤️",
        severity: esFav ? "info" : "success",
      });
      return esFav ? prev.filter((f) => f !== id) : [...prev, id];
    });
  };
 
  const cerrarSnackbar = () => setSnackbar((s) => ({ ...s, open: false }));
 
  return {
    filtro, setFiltro,
    favoritos,
    busqueda, setBusqueda,
    snackbar, setSnackbar, 
    cerrarSnackbar,
    toggleFavorito,
  };
}
 
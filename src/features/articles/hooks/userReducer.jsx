import { useReducer } from "react";

// Reducer para el carrito de compras
function carritoReducer(state, action) {
  switch (action.type) {
    case "AGREGAR":
      return [...state, action.payload];
    case "QUITAR":
      return state.filter((item) => item !== action.payload);
    default:
      return state;
  }
}

export function useCarrito() {
  const [carrito, dispatch] = useReducer(carritoReducer, []);

  const agregar = (nombre) => dispatch({ type: "AGREGAR", payload: nombre });
  const quitar  = (nombre) => dispatch({ type: "QUITAR",  payload: nombre });

  return { carrito, agregar, quitar };
}
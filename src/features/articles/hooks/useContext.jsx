import { createContext, useContext } from "react";

// Contexto de tema global (color de acento)
export const ThemeOfferContext = createContext({ accentColor: "#fbbf24" });

export function useThemeOffer() {
  return useContext(ThemeOfferContext);
}
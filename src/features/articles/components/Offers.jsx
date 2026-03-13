import { Box, Button, Card, CardContent, CardMedia, Chip, IconButton, InputBase, Snackbar, Alert, Stack, Tooltip, Typography, Badge, Modal, Divider, } from "@mui/material";
import { ShoppingCart, FavoriteBorder, Favorite, Search, Timer, LocalOffer, Close, Delete, } from "@mui/icons-material";
import { useState } from "react";

// Hooks separados 
import { useOfferState } from "../hooks/useState";
import { useContador } from "../hooks/useEffect";
import { ThemeOfferContext, useThemeOffer } from "../hooks/useContext";
import { useSearchRef } from "../hooks/useRef";
import { useCarrito } from "../hooks/userReducer";
import { useAgregarCarrito } from "../hooks/userCallback";
import { useProductosFiltrados } from "../hooks/useMemo";
import { useDebounce } from "../hooks/useDebounce";

// Datos
const productos = [
  { id: 1, nombre: "Sistema Line Array", tag: "Audio", precioOriginal: "$850.000", precioOferta: "$595.000", descuento: 30, imagen: "https://i.pinimg.com/736x/8e/5e/d4/8e5ed48f55fb3f1782b4196d4e3d1a19.jpg" },
  { id: 2, nombre: "Moving Head Beam", tag: "Iluminación", precioOriginal: "$320.000", precioOferta: "$224.000", descuento: 30, imagen: "https://i.pinimg.com/736x/a8/9c/fa/a89cfa902493401d434b2cfc9701f338.jpg" },
  { id: 3, nombre: "Consola Digital", tag: "Audio", precioOriginal: "$420.000", precioOferta: "$315.000", descuento: 25, imagen: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&q=80" },
  { id: 4, nombre: "Pantalla LED Modular", tag: "Iluminación", precioOriginal: "$600.000", precioOferta: "$420.000", descuento: 30, imagen: "https://i.pinimg.com/736x/1d/bd/fd/1dbdfd65d7dd2c759f78546f8a7a2f76.jpg" },
  { id: 5, nombre: "Subwoofer Doble 18\"", tag: "Audio", precioOriginal: "$380.000", precioOferta: "$266.000", descuento: 30, imagen: "https://i.pinimg.com/736x/96/db/fc/96dbfc5f2a5e857431897a8dfae0feae.jpg" },
  { id: 6, nombre: "Láser RGB Profesional", tag: "Iluminación", precioOriginal: "$280.000", precioOferta: "$196.000", descuento: 30, imagen: "https://i.pinimg.com/1200x/08/7f/66/087f669138aeb811f99f99c19bd5737a.jpg" },
];

const tagStyle = {
  Audio: { bg: "#dbeafe", color: "#1d4ed8" },
  Iluminación: { bg: "#fef3c7", color: "#b45309" },
};

// ── Modal del carrito ─────────────────────────────────────────────────────────
function CarritoModal({ open, onClose, carrito, onQuitar }) {
  // Agrupa los items y cuenta cantidades
  const items = carrito.reduce((acc, nombre) => {
    const producto = productos.find((p) => p.nombre === nombre);
    if (!producto) return acc;
    const existe = acc.find((i) => i.id === producto.id);
    if (existe) {
      existe.cantidad += 1;
    } else {
      acc.push({ ...producto, cantidad: 1 });
    }
    return acc;
  }, []);

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: { xs: "90%", sm: 480 }, bgcolor: "white", borderRadius: 3, boxShadow: "0 25px 60px rgba(0,0,0,0.2)", outline: "none", overflow: "hidden", }} >
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ px: 3, py: 2.5, bgcolor: "#0f172a" }}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <ShoppingCart sx={{ color: "#fbbf24", fontSize: 20 }} />
            <Typography fontWeight={700} color="white" fontSize="1rem">
              Carrito
            </Typography>
            <Chip label={`${carrito.length} item${carrito.length !== 1 ? "s" : ""}`} size="small" sx={{ bgcolor: "#fbbf24", color: "#0f172a", fontWeight: 700, fontSize: "0.7rem" }} />
          </Stack>
          <IconButton onClick={onClose} size="small" sx={{ color: "#94a3b8", "&:hover": { color: "white" } }}>
            <Close fontSize="small" />
          </IconButton>
        </Stack>

        {/* Contenido */}
        <Box sx={{ px: 3, py: 2, maxHeight: 380, overflowY: "auto" }}>
          {items.length === 0 ? (
            <Box textAlign="center" py={5}>
              <ShoppingCart sx={{ fontSize: 48, color: "#e2e8f0", mb: 1 }} />
              <Typography color="text.secondary" fontSize="0.9rem">
                Tu carrito está vacío
              </Typography>
            </Box>
          ) : (
            <Stack spacing={2}>
              {items.map((item) => (
                <Stack key={item.id} direction="row" alignItems="center" spacing={2}>
                  {/* Imagen */}
                  <Box component="img" src={item.imagen} alt={item.nombre} sx={{ width: 56, height: 56, borderRadius: 2, objectFit: "cover", flexShrink: 0 }} />
                  {/* Info */}
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography fontWeight={700} color="#0f172a" fontSize="0.88rem">
                      {item.nombre}
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={1} mt={0.3}>
                      <Typography fontSize="0.82rem" color="#ef4444" fontWeight={700}>
                        {item.precioOferta}
                      </Typography>
                      <Typography fontSize="0.75rem" color="#94a3b8">
                        x{item.cantidad}
                      </Typography>
                    </Stack>
                  </Box>
                  {/* Quitar */}
                  <Tooltip title="Quitar del carrito">
                    <IconButton
                      size="small"
                      onClick={() => onQuitar(item.nombre)}
                      sx={{ color: "#94a3b8", "&:hover": { color: "#ef4444", bgcolor: "#fff0f0" } }}
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Stack>
              ))}
            </Stack>
          )}
        </Box>

        {/* Footer */}
        {items.length > 0 && (
          <>
            <Divider />
            <Box sx={{ px: 3, py: 2.5 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography color="#64748b" fontSize="0.88rem">
                  Total estimado
                </Typography>
                <Typography fontWeight={800} color="#0f172a" fontSize="1rem">
                  {carrito.length} equipo{carrito.length !== 1 ? "s" : ""} / día
                </Typography>
              </Stack>
              <Button fullWidth variant="contained" sx={{ bgcolor: "#0f172a", color: "white", extTransform: "none", fontWeight: 700, borderRadius: 2, py: 1.3, "&:hover": { bgcolor: "#1e293b" }, }} >
                Solicitar cotización
              </Button>
            </Box>
          </>
        )}
      </Box>
    </Modal>
  );
}

// ── Componente interno ────────────────────────────────────────────────────────
function OffersContent() {
  const { accentColor } = useThemeOffer();
  const { filtro, setFiltro, favoritos, busqueda,
    setBusqueda, snackbar, cerrarSnackbar,
    toggleFavorito, setSnackbar } = useOfferState();
  const tiempoFormateado = useContador(2 * 60 * 60);
  const searchRef = useSearchRef();
  const { carrito, agregar, quitar } = useCarrito();
  const busquedaDebounced = useDebounce(busqueda, 400);
  const productosFiltrados = useProductosFiltrados(productos, filtro, busquedaDebounced);
  const agregarAlCarrito = useAgregarCarrito(agregar, setSnackbar);

  const [modalOpen, setModalOpen] = useState(false);

  return (
    <Box sx={{ bgcolor: "#f8fafc", minHeight: "100vh", pb: 8 }}>

      {/* ── BANNER ──────────────────────────────────────────────────────── */}
      <Box
        sx={{bgcolor: "#0f172a", py: { xs: 5, md: 7 }, px: { xs: 2, md: 6 }, textAlign: "center", position: "relative", overflow: "hidden","&::before": {content: '""', position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(251,191,36,0.07) 0%, transparent 70%)", top: -150, right: -100, pointerEvents: "none",
          },
        }}
      >
        <Stack direction="row" justifyContent="center" alignItems="center" spacing={1} mb={2}>
          <LocalOffer sx={{ color: accentColor, fontSize: 20 }} />
          <Typography fontWeight={700} color="white" fontSize="1.1rem">
            Ofertas especiales
          </Typography>
        </Stack>

        <Typography variant="h3" fontWeight={800} color="white"
          sx={{ fontSize: { xs: "2rem", md: "2.6rem" }, mb: 1.5 }}
        >
          Hasta{" "}
          <Box component="span" sx={{ color: "#ef4444" }}>30% OFF</Box>
          {" "}en equipos seleccionados
        </Typography>

        <Typography color="#64748b" mb={3}>
          Solo por tiempo limitado — aprovecha antes de que termine
        </Typography>

        <Stack direction="row" justifyContent="center" alignItems="center" spacing={1.5}>
          <Timer sx={{ color: "#ef4444" }} />
          <Typography fontWeight={800} fontSize="2rem" color="#ef4444" letterSpacing={3}>
            {tiempoFormateado}
          </Typography>
        </Stack>
      </Box>

      <Box sx={{ px: { xs: 2, md: 6 }, pt: 5 }}>

        {/* ── BARRA BÚSQUEDA Y FILTROS ─────────────────────────────────── */}
        <Stack direction={{ xs: "column", sm: "row" }} justifyContent="space-between" alignItems={{ sm: "center" }}spacing={2} mb={5}>
          <Box sx={{ display: "flex", alignItems: "center", bgcolor: "white", border: "1px solid #e2e8f0", borderRadius: 2, px: 1.5, py: 0.6, width: { xs: "100%", sm: 280 }, "&:focus-within": { borderColor: accentColor }, transition: "border-color 0.2s", }}>
            <Search sx={{ color: "#94a3b8", fontSize: 20, mr: 1 }} />
            <InputBase inputRef={searchRef} placeholder="Buscar equipos..." value={busqueda} onChange={(e) => setBusqueda(e.target.value)}sx={{ fontSize: "0.9rem", flex: 1 }}/>
          </Box>

          <Stack direction="row" spacing={1}>
            {["Todos", "Audio", "Iluminación"].map((f) => (
              <Button
                key={f}
                onClick={() => setFiltro(f)}
                size="small"
                variant={filtro === f ? "contained" : "outlined"}
                sx={{
                  textTransform: "none", borderRadius: 2, fontWeight: 600,
                  ...(filtro === f
                    ? { bgcolor: "#0f172a", color: "white", "&:hover": { bgcolor: "#1e293b" } }
                    : { borderColor: "#e2e8f0", color: "#64748b", "&:hover": { borderColor: "#0f172a" } }
                  ),
                }}
              >
                {f}
              </Button>
            ))}
          </Stack>

          {/* Botón carrito — abre modal */}
          <Badge badgeContent={carrito.length} color="error">
            <IconButton
              onClick={() => setModalOpen(true)}
              sx={{
                border: "1px solid #e2e8f0", borderRadius: 2,
                "&:hover": { borderColor: "#fbbf24", bgcolor: "#fef3c7" },
                transition: "all 0.2s",
              }}
            >
              <ShoppingCart sx={{ color: "#0f172a" }} />
            </IconButton>
          </Badge>
        </Stack>

        {/* ── GRID ─────────────────────────────────────────────────────── */}
        {productosFiltrados.length === 0 ? (
          <Box textAlign="center" py={10}>
            <Typography color="text.secondary">
              No se encontraron equipos con "{busquedaDebounced}".
            </Typography>
          </Box>
        ) : (


          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 3 }}>
            {productosFiltrados.map((producto) => {
              const tc = tagStyle[producto.tag]; const esFavorito = favoritos.includes(producto.id);
              return (
                <Card key={producto.id} elevation={0} sx={{ border: "1px solid #e2e8f0", borderRadius: 3, overflow: "hidden", display: "flex", flexDirection: "column", transition: "all 0.2s", "&:hover": { boxShadow: "0 8px 30px rgba(0,0,0,0.08)", borderColor: accentColor, transform: "translateY(-3px)" }, }}>
                  <Box sx={{ position: "relative", height: 200, overflow: "hidden" }}>
                    <CardMedia component="img" image={producto.imagen} alt={producto.nombre} sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
                    <Box sx={{ position: "absolute", top: 10, left: 10, bgcolor: "#ef4444", color: "white", fontWeight: 800, fontSize: "0.75rem", px: 1, py: 0.3, borderRadius: 1 }}>
                      -{producto.descuento}%
                    </Box>
                    <Tooltip title={esFavorito ? "Quitar de favoritos" : "Agregar a favoritos"}>
                      <IconButton onClick={() => toggleFavorito(producto.id)} sx={{ position: "absolute", top: 8, right: 8, bgcolor: "white", boxShadow: "0 2px 8px rgba(0,0,0,0.12)", width: 32, height: 32, "&:hover": { bgcolor: "#fff0f0" } }}>
                        {esFavorito
                          ? <Favorite sx={{ fontSize: 16, color: "#ef4444" }} />
                          : <FavoriteBorder sx={{ fontSize: 16, color: "#94a3b8" }} />
                        }
                      </IconButton>
                    </Tooltip>
                  </Box>

                  <CardContent sx={{ p: 2.5, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                    <Chip label={producto.tag} size="small" sx={{ alignSelf: "flex-start", bgcolor: tc.bg, color: tc.color, fontWeight: 700, fontSize: "0.7rem", mb: 1 }} />
                    <Typography fontWeight={700} color="#0f172a" fontSize="0.95rem" mb={1.5}>
                      {producto.nombre}
                    </Typography>
                    <Stack direction="row" alignItems="baseline" spacing={1} mb={2.5}>
                      <Typography fontWeight={800} color="#0f172a" fontSize="1.1rem">{producto.precioOferta}</Typography>
                      <Typography variant="caption" color="text.secondary" sx={{ textDecoration: "line-through" }}>{producto.precioOriginal}</Typography>
                      <Typography variant="caption" color="#ef4444" fontWeight={700}>/ día</Typography>
                    </Stack>
                    <Stack direction="row" spacing={1.5} mt="auto">
                      <Button variant="contained" fullWidth startIcon={<ShoppingCart fontSize="small" />} onClick={() => agregarAlCarrito(producto)} sx={{ bgcolor: "#0f172a", color: "white", textTransform: "none", fontWeight: 600, borderRadius: 2, "&:hover": { bgcolor: "#1e293b" } }}>
                        Al carrito
                      </Button>
                      <Tooltip title={esFavorito ? "Quitar de favoritos" : "Favoritos"}>
                        <IconButton onClick={() => toggleFavorito(producto.id)} sx={{ border: "1px solid #e2e8f0", borderRadius: 2, "&:hover": { bgcolor: "#fff0f0", borderColor: "#fca5a5" } }}>
                          {esFavorito
                            ? <Favorite sx={{ fontSize: 18, color: "#ef4444" }} />
                            : <FavoriteBorder sx={{ fontSize: 18, color: "#94a3b8" }} />
                          }
                        </IconButton>
                      </Tooltip>
                    </Stack>
                  </CardContent>
                </Card>
              );
            })}
          </Box>
        )}
      </Box>

      {/* ── MODAL CARRITO ────────────────────────────────────────────────── */}
      <CarritoModal open={modalOpen} onClose={() => setModalOpen(false)} carrito={carrito} onQuitar={quitar} />

      {/* ── SNACKBAR ─────────────────────────────────────────────────────── */}
      <Snackbar open={snackbar.open} autoHideDuration={2500} onClose={cerrarSnackbar} anchorOrigin={{ vertical: "bottom", horizontal: "center" }} >
        <Alert severity={snackbar.severity} onClose={cerrarSnackbar} sx={{ borderRadius: 2 }}>
          {snackbar.msg}
        </Alert>
      </Snackbar>
    </Box>
  );
}

// ── Export con Provider ───────────────────────────────────────────────────────
export function Offers() {
  return (
    <ThemeOfferContext.Provider value={{ accentColor: "#fbbf24" }}>
      <OffersContent />
    </ThemeOfferContext.Provider>
  );
}
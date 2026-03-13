import { Box, Button, Card, CardContent, CardMedia, Chip, IconButton, Typography, Stack, Tooltip,} from "@mui/material";
import { ShoppingCart, FavoriteBorder, Star } from "@mui/icons-material";

const productos = [
  {
    id: 1,
    nombre: "Sistema Line Array",
    tag: "Audio",
    precio: "$850.000 / día",
    rating: 4.8,
    imagen: "https://www.tiendavisionbroadcast.co/wp-content/uploads/2024/11/SISTEMA-LINE-ARRAY-AL-2210-2-1000x812.webp",
    descripcion: "Torres de sonido profesional de alta potencia. Ideal para conciertos y eventos masivos.",
  },
  {
    id: 2,
    nombre: "Moving Head Beam",
    tag: "Iluminación",
    precio: "$320.000 / día",
    rating: 4.6,
    imagen: "https://http2.mlstatic.com/D_Q_NP_788614-CBT84095492742_052025-O.webp",
    descripcion: "Cabezas móviles de haz puntual para efectos de iluminación dinámicos en escena.",
  },
  {
    id: 3,
    nombre: "Consola Digital",
    tag: "Audio",
    precio: "$420.000 / día",
    rating: 4.9,
    imagen: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=600&q=80",
    descripcion: "Mesa de mezclas digital de última generación con control total de efectos.",
  },
  {
    id: 4,
    nombre: "Láser RGB Profesional",
    tag: "Iluminación", 
    precio: "$280.000 / día",
    rating: 4.7,
    imagen: "https://i.pinimg.com/1200x/08/7f/66/087f669138aeb811f99f99c19bd5737a.jpg",
    descripcion: "Efectos láser multicolor de alta precisión para eventos nocturnos y espectáculos.",
  },
];

const tagStyle = {
  Audio:       { bg: "#dbeafe", color: "#1d4ed8" },
  Iluminación: { bg: "#fef3c7", color: "#b45309" },
};

export default function Articles() {
  return (
    <Box sx={{ bgcolor: "#f8fafc", minHeight: "100vh", py: { xs: 5, md: 7 }, px: { xs: 2, md: 6 } }}>

      {/* Encabezado */}
      <Box mb={4}>
        <Typography variant="h5" fontWeight={700} color="#0f172a">
          Productos
        </Typography>
        <Typography variant="body2" color="text.secondary" mt={0.5}>
          {productos.length} equipos disponibles para alquiler
        </Typography>
      </Box>

      {/* Grid 2x2 */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: 3,
        }}
      >
        {productos.map((producto) => {
          const tc = tagStyle[producto.tag];
          return (
            <Card
              key={producto.id}
              elevation={0}
              sx={{
                border: "1px solid #e2e8f0",
                borderRadius: 3,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                transition: "all 0.2s",
                "&:hover": {
                  boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
                  borderColor: "#fbbf24",
                  transform: "translateY(-3px)",
                },
              }}
            >
              {/* Imagen */}
              <Box sx={{ position: "relative", height: 220, overflow: "hidden" }}>
                <CardMedia
                  component="img"
                  image={producto.imagen}
                  alt={producto.nombre}
                  sx={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <Chip label={producto.tag} size="small"  sx={{  position: "absolute", top: 10, left: 10, bgcolor: tc.bg, color: tc.color,fontWeight: 700, fontSize: "0.7rem", }} />
              </Box>

              {/* Contenido */}
              <CardContent sx={{ p: 2.5, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                <Stack direction="row" alignItems="center" spacing={0.5} mb={0.8}>
                  <Star sx={{ fontSize: 15, color: "#f59e0b" }} />
                  <Typography fontSize="0.8rem" fontWeight={600} color="#64748b">
                    {producto.rating}
                  </Typography>
                </Stack>

                <Typography fontWeight={700} color="#0f172a" fontSize="1rem" mb={0.5}>
                  {producto.nombre}
                </Typography>

                <Typography variant="body2" color="#64748b" lineHeight={1.6} mb={2} sx={{ flexGrow: 1 }}>
                  {producto.descripcion}
                </Typography>

                <Typography fontWeight={800} color="#0f172a" fontSize="1rem" mb={2}>
                  {producto.precio}
                </Typography>

                {/* Botones */}
                <Stack direction="row" spacing={1.5}>
                  <Button variant="contained"fullWidth startIcon={<ShoppingCart fontSize="small" />} sx={{ bgcolor: "#0f172a", color: "white",textTransform: "none", fontWeight: 600,borderRadius: 2,"&:hover": { bgcolor: "#1e293b" },
                    }}
                  >
                    Añadir al carrito
                  </Button>

                  <Tooltip title="Favoritos">
                    <IconButton sx={{  border: "1px solid #e2e8f0", borderRadius: 2,  px: 1.5,"&:hover": { bgcolor: "#fff0f0", borderColor: "#fca5a5" }, }}>
                      <FavoriteBorder sx={{ color: "#94a3b8", fontSize: 20 }} />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </CardContent>
            </Card>
          );
        })}
      </Box>

    </Box>
  );
}
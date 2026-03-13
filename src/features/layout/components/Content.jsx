import { Box, Button, Card, CardContent, CardMedia, Chip, Typography, Stack, } from "@mui/material";
import { HeadsetMic, Event, EmojiEvents, Business, GitHub, } from "@mui/icons-material";

const eventTypes = [
  { icon: <EmojiEvents fontSize="small" />, label: "Conciertos" },
  { icon: <Business fontSize="small" />, label: "Corporativos" },
  { icon: <Event fontSize="small" />, label: "Bodas" },
  { icon: <HeadsetMic fontSize="small" />, label: "Conferencias" },
];

const equipos = [
  { id: 1, nombre: "Sistema Line Array",   tag: "Audio",       imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCIKWDa85Go7kPMX5g6_cGdjkWWluREbJGKw&",       descripcion: "Torres de sonido de alta potencia para eventos grandes." },
  { id: 2, nombre: "Moving Head Beam",     tag: "Iluminación", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR80fSAYiRnEOSFpghCcZMxmNkkjR6cy9TZ9Q&s",     descripcion: "Cabezas móviles para efectos de luz dinámicos en escena." },
  { id: 3, nombre: "Consola Digital",      tag: "Audio",       imagen: "https://superaudio.com.co/wp-content/uploads/2024/10/X32-BEHRINGER-CONSOLADIGITAL-2-1.jpg",          descripcion: "Mesa de mezclas digital con control total de efectos." },
  { id: 4, nombre: "Pantalla LED Modular", tag: "Iluminación", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSv8DgGWkjp1qfYeZ4mlJB7y0CEpkAdW0TLZg&s",     descripcion: "Paneles LED configurables para fondos de escenario." },
  { id: 5, nombre: "Subwoofer Doble 18\"", tag: "Audio",       imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYwxBthB5YF8OKFd2TzNA6g_GhXNx0HrtgaQ&s",     descripcion: "Graves profundos para complementar cualquier sistema." },
  { id: 6, nombre: "Láser RGB",            tag: "Iluminación", imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQRd27RK4r6x7Pwg3AFXo9cfscQ_x0_nUFGQ&s",     descripcion: "Efectos láser multicolor para eventos nocturnos." },
];

const tagStyle = {
  Audio:       { bg: "#dbeafe", color: "#1d4ed8" },
  Iluminación: { bg: "#fef3c7", color: "#b45309" },
};

export default function Content() {
  return (
    <Box>

      {/* ── HERO ──────────────────────────────────────────────────────────── */}
      <Box sx={{ bgcolor: "#0f172a", color: "white", py: { xs: 8, md: 11 }, px: 2, textAlign: "center" }}>
        <Typography variant="h3" fontWeight={700} sx={{ fontSize: { xs: "2rem", md: "2.8rem" }, mb: 2 }}>
          Sonido e iluminación{" "}
          <Box component="span" sx={{ color: "#fbbf24" }}>
            para tu evento
          </Box>
        </Typography>
        <Typography variant="body1" sx={{ color: "#94a3b8", maxWidth: 480, mx: "auto", mb: 4, lineHeight: 1.75 }}>
          Alquilamos y operamos equipos profesionales de audio e iluminación. Nosotros
          nos encargamos de todo — tú solo disfruta.
        </Typography>
      </Box>

      {/* ── BARRA TIPOS ───────────────────────────────────────────────────── */}
      <Box sx={{ bgcolor: "#1e293b", py: 2 }}>
        <Stack direction="row" justifyContent="center" spacing={{ xs: 2, md: 5 }} flexWrap="wrap" useFlexGap>
          {eventTypes.map((e) => (
            <Stack key={e.label} direction="row" alignItems="center" spacing={0.8}>
              <Box sx={{ color: "#fbbf24", display: "flex" }}>{e.icon}</Box>
              <Typography color="#94a3b8" fontSize="0.85rem" fontWeight={500}>
                {e.label}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Box>

      {/* ── EQUIPOS ───────────────────────────────────────────────────────── */}
      <Box sx={{ py: { xs: 6, md: 8 }, px: { xs: 2, md: 6 } }}>
        <Typography variant="h5" fontWeight={700} color="#0f172a" mb={1}>
          Equipos disponibles
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={4}>
          Todo incluye instalación, operación y desmontaje.
        </Typography>

        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 3 }}>
          {equipos.map((equipo) => {
            const tc = tagStyle[equipo.tag];
            return (
              <Card
                key={equipo.id}
                elevation={0}
                sx={{
                  border: "1px solid #e2e8f0", borderRadius: 3,
                  overflow: "hidden", display: "flex", flexDirection: "column",
                  transition: "all 0.2s",
                  "&:hover": { boxShadow: "0 8px 30px rgba(0,0,0,0.08)", borderColor: "#fbbf24", transform: "translateY(-4px)" },
                }}
              >
                <Box sx={{ height: 200, overflow: "hidden" }}>
                  <CardMedia component="img" image={equipo.imagen} alt={equipo.nombre}
                    sx={{ width: "100%", height: "100%", objectFit: "cover" }} />
                </Box>
                <CardContent sx={{ p: 2.5, flexGrow: 1, display: "flex", flexDirection: "column" }}>
                  <Chip label={equipo.tag} size="small" sx={{ alignSelf: "flex-start", bgcolor: tc.bg, color: tc.color, fontWeight: 600, fontSize: "0.7rem", mb: 1 }} />
                  <Typography fontWeight={700} color="#0f172a" mb={0.5}>
                    {equipo.nombre}
                  </Typography>
                  <Typography variant="body2" color="#64748b" lineHeight={1.6} sx={{ flexGrow: 1 }}>
                    {equipo.descripcion}
                  </Typography>
                  <Button variant="text" size="small" sx={{ mt: 2, alignSelf: "flex-start", color: "#b45309", textTransform: "none", fontWeight: 600, p: 0, "&:hover": { bgcolor: "transparent", color: "#f59e0b" } }}>
                    Consultar disponibilidad →
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </Box>

        {/* REPOSITORIO ─────────────────────────────────────────── */}
        <Box textAlign="center" mt={7}>
          <Button
            variant="outlined"
            size="large"
            startIcon={<GitHub />}
            href="https://github.com/Mateotr12/TrabajoReact3"
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              borderColor: "#0f172a",
              color: "#0f172a",
              textTransform: "none",
              fontWeight: 600,
              borderRadius: 2,
              px: 4,
              py: 1.2,
              "&:hover": { bgcolor: "#0f172a", color: "white" },
              transition: "all 0.2s",
            }}
          >
            Ver repositorio en GitHub
          </Button>
        </Box>

      </Box>

    </Box>
  );
}
import { Box, Typography, Stack, IconButton, Link, Divider, Grid } from "@mui/material";
import { NavLink } from "react-router-dom";
import { GraphicEq, LocationOn, Phone,Email,Instagram,Facebook,WhatsApp,
} from "@mui/icons-material";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Productos", to: "/articles" },
  { label: "Ofertas", to: "/offers" },
];

const socials = [
  { icon: <Instagram />, label: "Instagram", color: "#e1306c", href: "#" },
  { icon: <Facebook />,  label: "Facebook",  color: "#1877f2", href: "#" },
  { icon: <WhatsApp />,  label: "WhatsApp",  color: "#25d366", href: "#" },
];

export function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: "#1e1e2f", color: "white", pt: 5, pb: 3 }}>
      <Box sx={{ px: { xs: 2, md: 4 } }}>
        <Grid container spacing={4}>

          <Grid size={{xs: 12,md: 3 }} >
            <Stack direction="row" alignItems="center" spacing={1} mb={1.5}>
              <GraphicEq sx={{ color: "#fbbf24" }} />
              <Typography fontWeight={800} fontSize="1.2rem">
                Claps<Box component="span" sx={{ color: "#fbbf24" }}>ON</Box>
              </Typography>
            </Stack>
            <Typography fontSize="0.82rem" color="#64748b" lineHeight={1.7}>
              Logística, alquiler y operación de equipos de audio e iluminación para eventos.
            </Typography>
          </Grid>

          {/* Navegación */}
          <Grid size={{xs: 6 ,md: 3 }}>
            <Typography fontSize="0.75rem" fontWeight={700} color="#64748b" textTransform="uppercase" letterSpacing={1} mb={2}>
              Navegación
            </Typography>
            <Stack spacing={1.2}>
              {navLinks.map((l) => ( <Link key={l.label} component={NavLink} to={l.to} underline="none" sx={{ fontSize: "0.88rem", color: "#94a3b8", "&:hover": { color: "#fbbf24" } }}> {l.label}
                </Link>
              ))}
            </Stack>
          </Grid>

          <Grid size={{xs: 6 ,md: 3 }}>
            <Typography fontSize="0.75rem" fontWeight={700} color="#64748b" textTransform="uppercase" letterSpacing={1} mb={2}>
              Contacto
            </Typography>
            <Stack spacing={1.5}>
              <Stack direction="row" spacing={1} alignItems="flex-start">
                <LocationOn sx={{ color: "#fbbf24", fontSize: 17, mt: 0.2 }} />
                <Typography fontSize="0.82rem" color="#94a3b8" lineHeight={1.6}>
                  Cl. 47 #63-125, Copacabana, Antioquia
                </Typography>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <Phone sx={{ color: "#fbbf24", fontSize: 17 }} />
                <Link href="tel:+573001234567" underline="none" sx={{ fontSize: "0.82rem", color: "#94a3b8", "&:hover": { color: "#fbbf24" } }}>
                  +57 333 263 1815
                </Link>
              </Stack>
              <Stack direction="row" spacing={1} alignItems="center">
                <Email sx={{ color: "#fbbf24", fontSize: 17 }} />
                <Link href="mailto:info@clapson.co" underline="none" sx={{ fontSize: "0.82rem", color: "#94a3b8", "&:hover": { color: "#fbbf24" } }}>
                  info@clapson.co
                </Link>
              </Stack>
            </Stack>
          </Grid>

          {/* Redes sociales */}
          <Grid size={{xs: 12,md: 3 }}>
            <Typography fontSize="0.75rem" fontWeight={700} color="#64748b" textTransform="uppercase" letterSpacing={1} mb={2}>
              Síguenos
            </Typography>
            <Stack direction="row" spacing={1}>
              {socials.map((r) => (
                <IconButton
                  key={r.label}
                  href={r.href}
                  size="small"
                  aria-label={r.label}
                  sx={{
                    color: "#64748b",
                    border: "1px solid rgba(255,255,255,0.08)",
                    "&:hover": { color: r.color, borderColor: r.color + "66", bgcolor: r.color + "15" },
                  }}
                >
                  {r.icon}
                </IconButton>
              ))}
            </Stack>
          </Grid>

        </Grid>

        <Divider sx={{ borderColor: "rgba(255,255,255,0.06)", mt: 4, mb: 2.5 }} />

        <Typography textAlign="center" fontSize="0.78rem" color="#334155">
          © {new Date().getFullYear()} ClapsON · Todos los derechos reservados
        </Typography>

      </Box>
    </Box>
  );
}
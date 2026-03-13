import {
  Box,
  Button,
  TextField,
  Typography,
  Stack,
} from "@mui/material";
import { AccountCircle, Lock } from "@mui/icons-material";

export function Myaccount() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f8fafc",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: 2,
      }}
    >
      <Box
        sx={{
          width: "100%",
          maxWidth: 400,
          bgcolor: "white",
          borderRadius: 3,
          border: "1px solid #e2e8f0",
          p: 4,
          boxShadow: "0 8px 30px rgba(0,0,0,0.06)",
        }}
      >
        {/* Ícono y título */}
        <Stack alignItems="center" mb={3}>
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              bgcolor: "#0f172a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              mb: 2,
            }}
          >
            <AccountCircle sx={{ color: "#fbbf24", fontSize: 30 }} />
          </Box>
          <Typography variant="h6" fontWeight={700} color="#0f172a">
            Iniciar sesión
          </Typography>
          <Typography variant="body2" color="text.secondary" mt={0.5}>
            Ingresa tus datos para continuar
          </Typography>
        </Stack>

        {/* Formulario */}
        <Stack spacing={2.5}>
          <TextField
            label="Correo electrónico"
            type="email"
            placeholder="ejemplo@correo.com"
            fullWidth
            size="small"
            InputProps={{ startAdornment: <AccountCircle sx={{ color: "#94a3b8", mr: 1, fontSize: 20 }} /> }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                "&:hover fieldset": { borderColor: "#fbbf24" },
                "&.Mui-focused fieldset": { borderColor: "#0f172a" },
              },
            }}
          />

          <TextField
            label="Contraseña"
            type="password"
            placeholder="••••••••"
            fullWidth
            size="small"
            InputProps={{ startAdornment: <Lock sx={{ color: "#94a3b8", mr: 1, fontSize: 20 }} /> }}
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: 2,
                "&:hover fieldset": { borderColor: "#fbbf24" },
                "&.Mui-focused fieldset": { borderColor: "#0f172a" },
              },
            }}
          />

          <Button
            variant="contained"
            fullWidth
            sx={{
              bgcolor: "#0f172a",
              color: "white",
              fontWeight: 700,
              textTransform: "none",
              borderRadius: 2,
              py: 1.3,
              mt: 0.5,
              "&:hover": { bgcolor: "#1e293b" },
            }}
          >
            Confirmar
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
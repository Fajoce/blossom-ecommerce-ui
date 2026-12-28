import { useState } from "react";

import { useNavigate } from "react-router-dom";

import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Box,
  Alert,
  InputAdornment,
  CircularProgress,
} from "@mui/material";

import { Email, Lock } from "@mui/icons-material";

import { useAppDispatch, useAppSelector } from "../../app/hooks";

import { loginAction } from "./authSlice";

export default function LoginPage() {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const { error, loading } = useAppSelector((state) => state.auth);

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  const [validationError, setValidationError] = useState("");

  const login = async () => {
    if (!email.trim()) {
      setValidationError("Email is required");

      return;
    }

    if (!password.trim()) {
      setValidationError("Password is required");

      return;
    }

    if (!email.includes("@")) {
      setValidationError("Enter a valid email");

      return;
    }

    try {
      setValidationError("");

      await dispatch(
        loginAction({
          email,

          password,
        }),
      ).unwrap();

      navigate("/products");
    } catch (error) {
      console.error("LOGIN ERROR", error);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",

        display: "flex",

        alignItems: "center",

        justifyContent: "center",

        background: "linear-gradient(135deg,#667eea 0%,#764ba2 100%)",

        p: 2,
      }}
    >
      <Container maxWidth="xs">
        <Paper
          elevation={10}
          sx={{
            p: 5,

            borderRadius: 4,

            animation: "slideUp .5s ease",

            "@keyframes slideUp": {
              from: {
                opacity: 0,

                transform: "translateY(40px)",
              },

              to: {
                opacity: 1,

                transform: "translateY(0)",
              },
            },
          }}
        >
          <Typography
            variant="h4"
            align="center"
            sx={{
              fontWeight: 700,

              mb: 1,
            }}
          >
            Welcome
          </Typography>

          <Typography
            align="center"
            color="text.secondary"
            sx={{
              mb: 4,
            }}
          >
            Sign in to your account
          </Typography>

          {error && (
            <Alert
              severity="error"
              sx={{
                mb: 3,

                borderRadius: 2,
              }}
            >
              {error}
            </Alert>
          )}

          {validationError && (
            <Alert
              severity="warning"
              sx={{
                mb: 3,

                borderRadius: 2,
              }}
            >
              {validationError}
            </Alert>
          )}

          <Box
            sx={{
              display: "flex",

              flexDirection: "column",

              gap: 3,
            }}
          >
            <TextField
              label="Email"
              fullWidth
              disabled={loading}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);

                setValidationError("");
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <TextField
              label="Password"
              type="password"
              fullWidth
              disabled={loading}
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);

                setValidationError("");
              }}
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <Button
              variant="contained"
              size="large"
              disabled={loading}
              onClick={login}
              sx={{
                mt: 2,

                py: 1.5,

                borderRadius: 3,

                fontWeight: 700,

                background: "linear-gradient(45deg,#667eea,#764ba2)",

                "&:hover": {
                  transform: "scale(1.03)",
                },

                transition: "0.3s",
              }}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Login"
              )}
            </Button>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}

import { useState } from "react";

import {
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Box,
  Alert,
  TextField,
  CircularProgress,
  Snackbar,
} from "@mui/material";

import { useNavigate } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "../../app/hooks";

import { removeFromCart, clearCart, updateQuantity } from "./cartSlice";

import { createOrderAction } from "../orders/orderSlice";

export default function CartPage() {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const { items } = useAppSelector((state) => state.cart);

  const [creatingOrder, setCreatingOrder] = useState(false);

  const [error, setError] = useState("");

  const [successMessage, setSuccessMessage] = useState("");

  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,

    0,
  );

  const changeQuantity = (productId: number, value: string) => {
    const quantity = Number(value);

    if (quantity >= 1) {
      dispatch(
        updateQuantity({
          productId,

          quantity,
        }),
      );
    }
  };

  const checkout = async () => {
    const invalidQuantity = items.some((item) => item.quantity <= 0);

    if (invalidQuantity) {
      setError("Quantity must be greater than zero");

      return;
    }

    const request = {
      items: items.map((item) => ({
        productId: item.productId,

        quantity: item.quantity,
      })),
    };

    try {
      setCreatingOrder(true);

      setError("");

      await dispatch(createOrderAction(request)).unwrap();

      dispatch(clearCart());

      setSuccessMessage("Order created successfully");

      setSnackbarOpen(true);

      setTimeout(() => {
        navigate("/orders");
      }, 1000);
    } catch (error: any) {
      setError(error?.message || "Error creating order");
    } finally {
      setCreatingOrder(false);
    }
  };

  if (items.length === 0) {
    return (
      <Container
        sx={{
          mt: 5,
        }}
      >
        <Alert severity="info">Your cart is empty</Alert>
      </Container>
    );
  }

  return (
    <Container
      maxWidth="md"
      sx={{
        mt: {
          xs: 2,
          md: 5,
        },
      }}
    >
      <Typography
        variant="h4"
        sx={{
          mb: 3,

          fontWeight: 700,

          fontSize: {
            xs: "1.8rem",
            md: "2.2rem",
          },
        }}
      >
        Shopping Cart
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      {/* DESKTOP TABLE */}

      <Box
        sx={{
          display: {
            xs: "none",
            md: "block",
          },
        }}
      >
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Product</TableCell>

                <TableCell>Price</TableCell>

                <TableCell>Quantity</TableCell>

                <TableCell>Subtotal</TableCell>

                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {items.map((item) => (
                <TableRow key={item.productId}>
                  <TableCell>{item.name}</TableCell>

                  <TableCell>
                    {new Intl.NumberFormat("es-CO", {
                      style: "currency",
                      currency: "COP",
                    }).format(item.price)}
                  </TableCell>

                  <TableCell>
                    <TextField
                      type="number"
                      size="small"
                      value={item.quantity}
                      slotProps={{
                        htmlInput: {
                          min: 1,
                        },
                      }}
                      sx={{
                        width: 90,
                      }}
                      onChange={(e) =>
                        changeQuantity(item.productId, e.target.value)
                      }
                    />
                  </TableCell>

                  <TableCell>
                    {new Intl.NumberFormat("es-CO", {
                      style: "currency",
                      currency: "COP",
                    }).format(item.price * item.quantity)}
                  </TableCell>

                  <TableCell>
                    <Button
                      variant="outlined"
                      color="error"
                      disabled={creatingOrder}
                      onClick={() => dispatch(removeFromCart(item.productId))}
                    >
                      Remove
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      {/* MOBILE CARDS */}

      <Box
        sx={{
          display: {
            xs: "flex",
            md: "none",
          },

          flexDirection: "column",

          gap: 2,
        }}
      >
        {items.map((item) => (
          <Paper
            key={item.productId}
            elevation={3}
            sx={{
              p: 2,

              borderRadius: 3,
            }}
          >
            <Typography
              sx={{
                fontWeight: 700,
              }}
            >
              {item.name}
            </Typography>

            <Typography>
              Price:{" "}
              {new Intl.NumberFormat("es-CO", {
                style: "currency",
                currency: "COP",
              }).format(item.price)}
            </Typography>

            <TextField
              label="Quantity"
              type="number"
              fullWidth
              sx={{
                mt: 2,
              }}
              value={item.quantity}
              slotProps={{
                htmlInput: {
                  min: 1,
                },
              }}
              onChange={(e) =>
                changeQuantity(
                  item.productId,

                  e.target.value,
                )
              }
            />

            <Typography
              sx={{
                mt: 2,
              }}
            >
              Subtotal:{" "}
              {new Intl.NumberFormat("es-CO", {
                style: "currency",
                currency: "COP",
              }).format(item.price * item.quantity)}
            </Typography>

            <Button
              fullWidth
              sx={{
                mt: 2,
              }}
              variant="outlined"
              color="error"
              disabled={creatingOrder}
              onClick={() => dispatch(removeFromCart(item.productId))}
            >
              Remove
            </Button>
          </Paper>
        ))}
      </Box>

      <Box
        sx={{
          mt: 3,

          display: "flex",

          flexDirection: {
            xs: "column",

            md: "row",
          },

          gap: 2,

          justifyContent: "space-between",

          alignItems: {
            xs: "stretch",

            md: "center",
          },
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
          }}
        >
          Total:{" "}
          {new Intl.NumberFormat("es-CO", {
            style: "currency",
            currency: "COP",
          }).format(total)}
        </Typography>

        <Button
          variant="contained"
          size="large"
          disabled={creatingOrder}
          onClick={checkout}
        >
          {creatingOrder ? (
            <CircularProgress size={24} color="inherit" />
          ) : (
            "Create Order"
          )}
        </Button>
      </Box>

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{
          vertical: "bottom",

          horizontal: "center",
        }}
      >
        <Alert severity="success" onClose={() => setSnackbarOpen(false)}>
          {successMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
}

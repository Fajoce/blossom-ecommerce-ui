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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
} from "@mui/material";

import type { OrderResponse } from "../orders/ordersApi";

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

  const [orderSummary, setOrderSummary] = useState<OrderResponse | null>(null);

  const [openSummary, setOpenSummary] = useState(false);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const currency = (value: number) =>
    new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
    }).format(value);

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
    const invalid = items.some((item) => item.quantity <= 0);

    if (invalid) {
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

      const response = await dispatch(createOrderAction(request)).unwrap();

      console.log("ORDER RESPONSE:", response);

      setOrderSummary(response);

      setOpenSummary(true);

      dispatch(clearCart());
    } catch (error: any) {
      console.error(error);

      setError(error?.message || "Error creating order");
    } finally {
      setCreatingOrder(false);
    }
  };

  if (items.length === 0 && !openSummary) {
    return (
      <Container sx={{ mt: 5 }}>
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
        }}
      >
        Shopping Cart
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError("")}>
          {error}
        </Alert>
      )}

      {/* DESKTOP */}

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

                  <TableCell>{currency(item.price)}</TableCell>

                  <TableCell>
                    <TextField
                      type="number"
                      size="small"
                      value={item.quantity}
                      sx={{
                        width: 90,
                      }}
                      slotProps={{
                        htmlInput: {
                          min: 1,
                        },
                      }}
                      onChange={(e) =>
                        changeQuantity(item.productId, e.target.value)
                      }
                    />
                  </TableCell>

                  <TableCell>{currency(item.price * item.quantity)}</TableCell>

                  <TableCell>
                    <Button
                      variant="outlined"
                      color="error"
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

      {/* MOBILE */}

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
              Price:
              {currency(item.price)}
            </Typography>

            <TextField
              fullWidth
              type="number"
              label="Quantity"
              value={item.quantity}
              sx={{
                mt: 2,
              }}
              slotProps={{
                htmlInput: {
                  min: 1,
                },
              }}
              onChange={(e) => changeQuantity(item.productId, e.target.value)}
            />

            <Typography
              sx={{
                mt: 2,
              }}
            >
              Subtotal:
              {currency(item.price * item.quantity)}
            </Typography>

            <Button
              fullWidth
              sx={{
                mt: 2,
              }}
              variant="outlined"
              color="error"
              onClick={() => dispatch(removeFromCart(item.productId))}
            >
              Remove
            </Button>
          </Paper>
        ))}
      </Box>

      {/* TOTAL */}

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
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontWeight: 700,
          }}
        >
          Total:
        </Typography>

        <Button
          variant="contained"
          size="large"
          disabled={creatingOrder}
          onClick={checkout}
        >
          {creatingOrder ? <CircularProgress size={24} /> : "Create Order"}
        </Button>
      </Box>

      {/* POPUP */}

      <Dialog
        open={openSummary}
        onClose={() => setOpenSummary(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Order created successfully</DialogTitle>

        <DialogContent>
          <Typography>
            User:
            <b> {orderSummary?.userName}</b>
          </Typography>

          <Typography>
            Email:
            <b> {orderSummary?.email}</b>
          </Typography>

          <Divider sx={{ my: 2 }} />

          <Typography
            sx={{
              fontWeight: 700,
            }}
          >
            Products
          </Typography>

          {orderSummary?.items?.map((item, index) => (
            <Paper
              key={`${item.productId}-${index}`}
              sx={{
                p: 2,
                mt: 2,
              }}
            >
              <Typography>{item.productName}</Typography>

              <Typography>
                Quantity:
                {item.quantity}
              </Typography>

              <Typography>
                Price:
                {currency(item.price)}
              </Typography>

              <Typography>
                Subtotal:
                {currency(item.subtotal)}
              </Typography>
            </Paper>
          ))}

          <Typography
            sx={{
              mt: 3,

              fontWeight: 700,

              fontSize: "1.2rem",
            }}
          >
            Total:
            {currency(orderSummary?.totalAmount ?? 0)}
          </Typography>
        </DialogContent>

        <DialogActions>
          <Button
            variant="contained"
            onClick={() => {
              setOpenSummary(false);

              navigate("/products");
            }}
          >
            Continue Shopping
          </Button>

          <Button
            onClick={() => {
              setOpenSummary(false);

              navigate("/orders");
            }}
          >
            My Orders
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

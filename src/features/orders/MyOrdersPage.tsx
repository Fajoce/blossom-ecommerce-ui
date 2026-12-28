import { useEffect } from "react";

import { useNavigate } from "react-router-dom";

import {
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TableContainer,
  Alert,
  CircularProgress,
  Box,
  Button,
} from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../app/hooks";

import { fetchMyOrders } from "./orderSlice";

export default function MyOrdersPage() {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const { orders, loading, error } = useAppSelector((state) => state.orders);

  const loadOrders = () => {
    dispatch(fetchMyOrders());
  };

  useEffect(() => {
    loadOrders();
  }, [dispatch]);

  if (loading) {
    return (
      <Box
        sx={{
          mt: 10,

          display: "flex",

          flexDirection: "column",

          justifyContent: "center",

          alignItems: "center",

          gap: 2,
        }}
      >
        <CircularProgress />

        <Typography>Loading orders...</Typography>
      </Box>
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
        My Orders
      </Typography>

      {error && (
        <Alert
          severity="error"
          sx={{
            mb: 3,
          }}
          action={
            <Button color="inherit" size="small" onClick={loadOrders}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      {!error && orders.length === 0 && (
        <Alert severity="info">You don't have any orders yet.</Alert>
      )}

      {orders.length > 0 && (
        <>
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
                    <TableCell>Order</TableCell>

                    <TableCell>Status</TableCell>

                    <TableCell align="right">Total</TableCell>

                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>#{order.id}</TableCell>

                      <TableCell>{order.status}</TableCell>

                      <TableCell align="right">
                        {new Intl.NumberFormat(
                          "es-CO",

                          {
                            style: "currency",

                            currency: "COP",
                          },
                        ).format(order.totalAmount)}
                      </TableCell>

                      <TableCell align="center">
                        <Button
                          variant="outlined"
                          size="small"
                          onClick={() => navigate(`/orders/${order.id}`)}
                        >
                          View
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
            {orders.map((order) => (
              <Paper
                key={order.id}
                elevation={3}
                sx={{
                  p: 2,

                  borderRadius: 3,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,

                    mb: 1,
                  }}
                >
                  Order #{order.id}
                </Typography>

                <Typography>Status: {order.status}</Typography>

                <Typography>
                  Total:{" "}
                  {new Intl.NumberFormat(
                    "es-CO",

                    {
                      style: "currency",

                      currency: "COP",
                    },
                  ).format(order.totalAmount)}
                </Typography>

                <Button
                  fullWidth
                  variant="outlined"
                  sx={{
                    mt: 2,
                  }}
                  onClick={() => navigate(`/orders/${order.id}`)}
                >
                  View Order
                </Button>
              </Paper>
            ))}
          </Box>
        </>
      )}
    </Container>
  );
}

import { useEffect, useState } from "react";

import {
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Box,
  CircularProgress,
  Alert,
  Button,
} from "@mui/material";

import { useParams } from "react-router-dom";

import { getOrderById, type OrderResponse } from "./ordersApi";

export default function OrderDetailPage() {
  const { id } = useParams();

  const [order, setOrder] = useState<OrderResponse | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  const loadOrder = async () => {
    if (!id) {
      setError("Order id is required");

      setLoading(false);

      return;
    }

    try {
      setLoading(true);

      setError("");

      const response = await getOrderById(Number(id));

      setOrder(response);
    } catch (error: any) {
      console.error("GET ORDER ERROR", error);

      setError(error?.message || "Unable to load order");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrder();
  }, [id]);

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

        <Typography>Loading order...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Container
        sx={{
          mt: 5,
        }}
      >
        <Alert
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={loadOrder}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      </Container>
    );
  }

  if (!order) {
    return (
      <Container
        sx={{
          mt: 5,
        }}
      >
        <Alert severity="info">Order not found.</Alert>
      </Container>
    );
  }

  return (
    <Container
      sx={{
        mt: 5,
      }}
    >
      <Typography
        variant="h4"
        sx={{
          mb: 3,

          fontWeight: 700,
        }}
      >
        Order #{order.id}
      </Typography>

      <Paper
        sx={{
          p: 3,
        }}
      >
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

        <Table
          sx={{
            mt: 3,
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell>Product</TableCell>

              <TableCell>Quantity</TableCell>

              <TableCell>Price</TableCell>

              <TableCell>Subtotal</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {order.items.map((item) => (
              <TableRow key={item.productId}>
                <TableCell>{item.productName}</TableCell>

                <TableCell>{item.quantity}</TableCell>

                <TableCell>
                  {new Intl.NumberFormat(
                    "es-CO",

                    {
                      style: "currency",

                      currency: "COP",
                    },
                  ).format(item.price)}
                </TableCell>

                <TableCell>
                  {new Intl.NumberFormat(
                    "es-CO",

                    {
                      style: "currency",

                      currency: "COP",
                    },
                  ).format(item.subtotal)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}

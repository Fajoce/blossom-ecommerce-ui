import { useEffect, useState } from "react";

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
  Chip,
  Card,
  CardContent,
  CardActions,
  TablePagination,
} from "@mui/material";

import { ShoppingBag, Visibility } from "@mui/icons-material";

import { useAppDispatch, useAppSelector } from "../../app/hooks";

import { fetchMyOrders } from "./orderSlice";

export default function MyOrdersPage() {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const { orders, loading, error } = useAppSelector((state) => state.orders);

  const [page, setPage] = useState(0);

  const [rowsPerPage, setRowsPerPage] = useState(5);

  const loadOrders = () => {
    setPage(0);

    dispatch(fetchMyOrders());
  };

  useEffect(() => {
    loadOrders();
  }, [dispatch]);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
    }).format(value);
  };

  const paginatedOrders = orders.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage,
  );

  if (loading) {
    return (
      <Box
        sx={{
          mt: 10,
          display: "flex",
          flexDirection: "column",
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
      maxWidth="lg"
      sx={{
        mt: {
          xs: 2,
          md: 5,
        },
      }}
    >
      {/* HEADER */}

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: {
            xs: "stretch",
            md: "center",
          },
          flexDirection: {
            xs: "column",
            md: "row",
          },
          gap: 2,
          mb: 4,
        }}
      >
        <Box>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 800,
            }}
          >
            My Orders
          </Typography>

          <Typography color="text.secondary">
            Manage and review your purchases
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<ShoppingBag />}
          onClick={() => navigate("/products")}
          sx={{
            borderRadius: 3,
            textTransform: "none",
          }}
        >
          Continue Shopping
        </Button>
      </Box>

      {error && (
        <Alert
          severity="error"
          sx={{
            mb: 3,
          }}
          action={
            <Button color="inherit" onClick={loadOrders}>
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      {!error && orders.length === 0 && (
        <Paper
          sx={{
            p: 4,
            textAlign: "center",
            borderRadius: 4,
          }}
        >
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              mb: 2,
            }}
          >
            No orders yet
          </Typography>

          <Button variant="contained" onClick={() => navigate("/products")}>
            Explore Products
          </Button>
        </Paper>
      )}

      {orders.length > 0 && (
        <>
          {/* DESKTOP */}

          <Box
            sx={{
              display: {
                xs: "none",
                md: "block",
              },
            }}
          >
            <TableContainer
              component={Paper}
              sx={{
                borderRadius: 4,
                boxShadow: 3,
              }}
            >
              <Table>
                <TableHead>
                  <TableRow
                    sx={{
                      backgroundColor: "action.hover",
                    }}
                  >
                    <TableCell
                      sx={{
                        fontWeight: 700,
                      }}
                    >
                      Order
                    </TableCell>

                    <TableCell
                      sx={{
                        fontWeight: 700,
                      }}
                    >
                      Status
                    </TableCell>

                    <TableCell
                      align="right"
                      sx={{
                        fontWeight: 700,
                      }}
                    >
                      Total
                    </TableCell>

                    <TableCell
                      align="center"
                      sx={{
                        fontWeight: 700,
                      }}
                    >
                      Actions
                    </TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {paginatedOrders.map((order) => (
                    <TableRow key={order.id} hover>
                      <TableCell>#{order.id}</TableCell>

                      <TableCell>
                        <Chip
                          label={order.status}
                          color="success"
                          size="small"
                        />
                      </TableCell>

                      <TableCell align="right">
                        {formatCurrency(order.totalAmount)}
                      </TableCell>

                      <TableCell align="center">
                        <Button
                          variant="outlined"
                          startIcon={<Visibility />}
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

            <TablePagination
              component="div"
              count={orders.length}
              page={page}
              rowsPerPage={rowsPerPage}
              rowsPerPageOptions={[5, 10, 25]}
              onPageChange={(_, newPage) => setPage(newPage)}
              onRowsPerPageChange={(event) => {
                setRowsPerPage(Number(event.target.value));

                setPage(0);
              }}
            />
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
            {paginatedOrders.map((order) => (
              <Card
                key={order.id}
                sx={{
                  borderRadius: 4,

                  boxShadow: 3,
                }}
              >
                <CardContent>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 800,
                    }}
                  >
                    Order #{order.id}
                  </Typography>

                  <Chip
                    label={order.status}
                    color="success"
                    sx={{
                      mt: 1,
                    }}
                  />

                  <Typography
                    sx={{
                      mt: 2,
                      fontWeight: 600,
                    }}
                  >
                    Total: {formatCurrency(order.totalAmount)}
                  </Typography>
                </CardContent>

                <CardActions
                  sx={{
                    px: 2,
                    pb: 2,
                  }}
                >
                  <Button
                    fullWidth
                    variant="contained"
                    onClick={() => navigate(`/orders/${order.id}`)}
                  >
                    View Order
                  </Button>
                </CardActions>
              </Card>
            ))}

            <TablePagination
              component="div"
              count={orders.length}
              page={page}
              rowsPerPage={rowsPerPage}
              rowsPerPageOptions={[5, 10, 25]}
              onPageChange={(_, newPage) => setPage(newPage)}
              onRowsPerPageChange={(event) => {
                setRowsPerPage(Number(event.target.value));

                setPage(0);
              }}
            />
          </Box>
        </>
      )}
    </Container>
  );
}

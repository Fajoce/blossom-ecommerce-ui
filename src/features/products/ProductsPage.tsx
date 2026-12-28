import { useEffect, useState } from "react";

import { ShoppingBag, AddShoppingCart } from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import { jwtDecode } from "jwt-decode";

import {
  Container,
  Typography,
  CircularProgress,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Button,
  Box,
  Chip,
  Snackbar,
} from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../app/hooks";

import { fetchProducts, deleteProductAction } from "./productSlice";

import { addToCart } from "../cart/cartSlice";

import type { Product } from "./productApi";

export default function ProductsPage() {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const cart = useAppSelector((state) => state.cart);

  const { products, loading, error } = useAppSelector(
    (state) => state.products,
  );

  const [name, setName] = useState("");

  const [minPrice, setMinPrice] = useState("");

  const [maxPrice, setMaxPrice] = useState("");

  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const [snackbarMessage, setSnackbarMessage] = useState("");

  const token = localStorage.getItem("token");

  let role = "";

  if (token) {
    const decoded: any = jwtDecode(token);

    role =
      decoded.role ||
      decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
  }

  const isAdmin = role === "ADMIN";

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const search = () => {
    dispatch(
      fetchProducts({
        name: name || undefined,

        minPrice: minPrice ? Number(minPrice) : undefined,

        maxPrice: maxPrice ? Number(maxPrice) : undefined,
      }),
    );
  };

  const addProductCart = (product: Product) => {
    const exists = cart.items.some((item) => item.productId === product.id);

    if (exists) {
      setSnackbarMessage("Product already exists in cart");

      setSnackbarOpen(true);

      return;
    }

    dispatch(
      addToCart({
        productId: product.id,

        name: product.name,

        price: product.price,

        quantity: 1,
      }),
    );

    setSnackbarMessage(`${product.name} added to cart`);

    setSnackbarOpen(true);
  };

  const removeProduct = (id: number) => {
    if (window.confirm("¿Está seguro de eliminar este producto?")) {
      dispatch(deleteProductAction(id));
    }
  };

  const editProduct = (id: number) => {
    navigate(`/products/edit/${id}`);
  };

  if (loading) {
    return (
      <Box
        sx={{
          mt: 10,

          display: "flex",

          justifyContent: "center",

          alignItems: "center",

          flexDirection: "column",

          gap: 2,
        }}
      >
        <CircularProgress />

        <Typography>Loading products...</Typography>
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
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,

          mb: 3,

          fontSize: {
            xs: "1.8rem",
            md: "2.2rem",
          },
        }}
      >
        Product Management
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Paper
        sx={{
          p: {
            xs: 2,
            md: 3,
          },

          mb: 4,

          borderRadius: 3,
        }}
      >
        <Box
          sx={{
            display: "flex",

            flexDirection: {
              xs: "column",
              md: "row",
            },

            gap: 2,
          }}
        >
          {isAdmin && (
            <Button
              variant="contained"
              color="success"
              onClick={() => navigate("/products/new")}
            >
              + New Product
            </Button>
          )}

          {!isAdmin && (
            <Button
              variant="outlined"
              startIcon={<ShoppingBag />}
              onClick={() => navigate("/orders")}
              sx={{
                fontSize: "0.95rem",
                minHeight: 40,
                minWidth: 160,
                px: 3,
                textTransform: "none",
              }}
            >
              My Orders
            </Button>
          )}

          {!isAdmin && (
            <Button
              variant="outlined"
              color="secondary"
              onClick={() => navigate("/cart")}
            >
              Cart
            </Button>
          )}

          <TextField
            label="Name"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <TextField
            label="Min Price"
            type="number"
            fullWidth
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />

          <TextField
            label="Max Price"
            type="number"
            fullWidth
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />

          <Button variant="contained" onClick={search}>
            Search
          </Button>
        </Box>
      </Paper>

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
                <TableCell>Name</TableCell>

                <TableCell>Description</TableCell>

                <TableCell>Price</TableCell>

                <TableCell>Stock</TableCell>

                <TableCell>Category</TableCell>

                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.name}</TableCell>

                  <TableCell>{product.description}</TableCell>

                  <TableCell>
                    {new Intl.NumberFormat("es-CO", {
                      style: "currency",
                      currency: "COP",
                    }).format(product.price)}
                  </TableCell>

                  <TableCell>
                    <Chip
                      label={product.stock}
                      color={product.stock > 0 ? "success" : "error"}
                    />
                  </TableCell>

                  <TableCell>{product.categoryId}</TableCell>

                  <TableCell>
                    {isAdmin ? (
                      <>
                        <Button
                          size="small"
                          variant="outlined"
                          onClick={() => editProduct(product.id)}
                        >
                          Edit
                        </Button>

                        <Button
                          size="small"
                          color="error"
                          variant="contained"
                          sx={{ ml: 1 }}
                          onClick={() => removeProduct(product.id)}
                        >
                          Delete
                        </Button>
                      </>
                    ) : (
                      <Button
                        variant="contained"
                        startIcon={<AddShoppingCart />}
                        onClick={() => addProductCart(product)}
                      >
                        Add Cart
                      </Button>
                    )}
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
        {products.map((product) => (
          <Paper
            key={product.id}
            sx={{
              p: 2,

              borderRadius: 3,
            }}
            elevation={3}
          >
            <Typography
              sx={{
                fontWeight: 700,
              }}
            >
              {product.name}
            </Typography>

            <Typography>{product.description}</Typography>

            <Typography>
              Price:{" "}
              {new Intl.NumberFormat("es-CO", {
                style: "currency",
                currency: "COP",
              }).format(product.price)}
            </Typography>

            <Typography>Stock: {product.stock}</Typography>

            {isAdmin ? (
              <Box sx={{ mt: 2 }}>
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={() => editProduct(product.id)}
                >
                  Edit
                </Button>

                <Button
                  fullWidth
                  sx={{ mt: 1 }}
                  color="error"
                  variant="contained"
                  onClick={() => removeProduct(product.id)}
                >
                  Delete
                </Button>
              </Box>
            ) : (
              <Button
                fullWidth
                sx={{ mt: 2 }}
                variant="contained"
                startIcon={<AddShoppingCart />}
                onClick={() => addProductCart(product)}
              >
                Add Cart
              </Button>
            )}
          </Paper>
        ))}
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
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
}

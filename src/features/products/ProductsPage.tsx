import { useEffect, useState } from "react";

import { ShoppingBag, AddShoppingCart } from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import {
  Container,
  Typography,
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
  Card,
  CardContent,
  CardActions,
  CircularProgress,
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

const auth = useAppSelector(
  (state) => state.auth
);
useEffect(() => {

  console.log("PRODUCT PAGE AUTH:", auth);

}, [auth]);

const role = auth.role ?? "";


const normalizedRole =
  role.replace("ROLE_", "").toUpperCase();


const isAdmin =
  normalizedRole === "ADMIN";


const isCustomer =
  normalizedRole === "CUSTOMER";



console.log("AUTH STATE:", auth);

console.log("AUTH ROLE:", role);

console.log("NORMALIZED ROLE:", normalizedRole);

console.log("IS ADMIN:", isAdmin);

console.log("IS CUSTOMER:", isCustomer);

 

  const [name, setName] = useState("");

  const [minPrice, setMinPrice] = useState("");

  const [maxPrice, setMaxPrice] = useState("");

  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const [snackbarMessage, setSnackbarMessage] = useState("");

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
    if (window.confirm("Are you sure to delete this product?")) {
      dispatch(deleteProductAction(id));
    }
  };

  const editProduct = (id: number) => {
    navigate(`/admin/products/edit/${id}`);
  };

  return (
    <Container
      maxWidth="lg"
      sx={{
        mt: 5,
      }}
    >
      <Typography
        variant="h4"
        sx={{
          fontWeight: 700,
          mb: 3,
        }}
      >
        {isAdmin ? "Product Management" : "Products"}
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      <Paper
        sx={{
          p: 3,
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
              onClick={() => navigate("/admin/products/new")}
            >
              + New Product
            </Button>
          )}

          {!isAdmin && (
            <>
              <Button
                variant="outlined"
                startIcon={<ShoppingBag />}
                onClick={() => navigate("/orders")}
              >
                My Orders
              </Button>

              <Button
                variant="outlined"
                color="secondary"
                onClick={() => navigate("/cart")}
              >
                Cart
              </Button>
            </>
          )}

          <TextField
            label="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <TextField
            label="Min Price"
            type="number"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
          />

          <TextField
            label="Max Price"
            type="number"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          />

          <Button variant="contained" onClick={search}>
            Search
          </Button>
        </Box>
      </Paper>

      {loading && products.length === 0 && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mt: 5,
          }}
        >
          <CircularProgress />
        </Box>
      )}

      {isAdmin && (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>

                <TableCell>Description</TableCell>

                <TableCell>Price</TableCell>

                <TableCell>Stock</TableCell>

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

                  <TableCell>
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
                      sx={{
                        ml: 1,
                      }}
                      onClick={() => removeProduct(product.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {!isAdmin && (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2,1fr)",
              md: "repeat(3,1fr)",
            },
            gap: 3,
          }}
        >
          {products.map((product) => (
            <Card
              key={product.id}
              sx={{
                borderRadius: 3,
              }}
            >
              <CardContent>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                  }}
                >
                  {product.name}
                </Typography>

                <Typography color="text.secondary">
                  {product.description}
                </Typography>

                <Typography
                  sx={{
                    mt: 2,
                    fontWeight: 700,
                  }}
                >
                  {new Intl.NumberFormat("es-CO", {
                    style: "currency",
                    currency: "COP",
                  }).format(product.price)}
                </Typography>

                <Typography>
                  Stock:
                  {product.stock}
                </Typography>
              </CardContent>

              <CardActions>
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<AddShoppingCart />}
                  disabled={product.stock <= 0}
                  onClick={() => addProductCart(product)}
                >
                  {product.stock <= 0 ? "Out of stock" : "Add Cart"}
                </Button>
              </CardActions>
            </Card>
          ))}
        </Box>
      )}

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={3000}
        onClose={() => setSnackbarOpen(false)}
      >
        <Alert severity="success">{snackbarMessage}</Alert>
      </Snackbar>
    </Container>
  );
}

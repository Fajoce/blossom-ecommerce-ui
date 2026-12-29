import { useEffect, useState } from "react";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";
import { ShoppingBag, AddShoppingCart } from "@mui/icons-material";
import { Logout } from "@mui/icons-material";
import { logout } from "../auth/authSlice";
import { useNavigate } from "react-router-dom";
import { Inventory2 } from "@mui/icons-material";

import { showSnackbar } from "../../shared/snackbar/snackbarSlice";

import AdminDashboard from "../dashboard/AdminDashboard";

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
  Card,
  CardContent,
  CardActions,
  Skeleton,
} from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../app/hooks";

import { fetchProducts, deleteProductAction } from "./productSlice";

import { addToCart } from "../cart/cartSlice";

import type { Product } from "./productApi";

function ProductSkeleton() {
    return (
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
        {[1, 2, 3, 6].map((item) => (
          <Card
            key={item}
            sx={{
              borderRadius: 3,
            }}
          >
            <CardContent>
              <Skeleton variant="text" height={35} />

              <Skeleton variant="text" width="80%" />

              <Skeleton
                variant="rectangular"
                height={40}
                sx={{
                  mt: 2,
                }}
              />
            </CardContent>

            <CardActions>
              <Skeleton variant="rectangular" width="100%" height={40} />
            </CardActions>
          </Card>
        ))}
      </Box>
    );
  }
export default function ProductsPage() {
  const dispatch = useAppDispatch();

  const navigate = useNavigate();

  const cart = useAppSelector((state) => state.cart);

  const { products, loading, error } = useAppSelector(
    (state) => state.products,
  );

  

  const auth = useAppSelector((state) => state.auth);
  useEffect(() => {
    console.log("PRODUCT PAGE AUTH:", auth);
  }, [auth]);

  const role = auth.role ?? "";

  const normalizedRole = role.replace("ROLE_", "").toUpperCase();

  const isAdmin = normalizedRole === "ADMIN";

  const isCustomer = normalizedRole === "CUSTOMER";
  const theme = useTheme();

  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  console.log("AUTH STATE:", auth);

  console.log("AUTH ROLE:", role);

  console.log("NORMALIZED ROLE:", normalizedRole);

  console.log("IS ADMIN:", isAdmin);

  console.log("IS CUSTOMER:", isCustomer);

  const [name, setName] = useState("");

  const [minPrice, setMinPrice] = useState("");

  const [maxPrice, setMaxPrice] = useState("");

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
      dispatch(
        showSnackbar({
          message: "Product already exists in cart",
          severity: "warning",
        }),
      );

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

    dispatch(
      showSnackbar({
        message: `${product.name} added to cart`,
        severity: "success",
      }),
    );
  };

  const removeProduct = (id: number) => {
    if (window.confirm("Are you sure to delete this product?")) {
      dispatch(deleteProductAction(id));
    }
  };

  const editProduct = (id: number) => {
    navigate(`/admin/products/edit/${id}`);
  };

  const logoutUser = () => {
    dispatch(logout());

    navigate("/login", {
      replace: true,
    });
  };

  return (
    <Container
      maxWidth="lg"
      sx={{
        mt: 5,
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
          mb: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
          }}
        >
          {isAdmin ? "Product Management" : "Products"}
        </Typography>

        <Button
          variant="contained"
          color="error"
          startIcon={<Logout />}
          onClick={logoutUser}
        >
          Logout
        </Button>
      </Box>
      {/* Dashboard del administrador */}
      {isAdmin && <AdminDashboard />}

      {error && (
        <Alert
          severity="error"
          sx={{
            mb: 3,
            borderRadius: 3,
          }}
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => dispatch(fetchProducts())}
            >
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      )}

      <Paper
        sx={{
          p: 3,
          mb: 4,
          borderRadius: 3,
        }}
      ></Paper>

      {error && (
        <Alert
          severity="error"
          sx={{
            mb: 3,
            borderRadius: 3,
          }}
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => dispatch(fetchProducts())}
            >
              Retry
            </Button>
          }
        >
          {error}
        </Alert>
      )}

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

      {loading && products.length === 0 && <ProductSkeleton />}

      {!loading && products.length === 0 && (
        <Paper
          sx={{
            p: 5,
            textAlign: "center",
            borderRadius: 3,
          }}
        >
          <Inventory2
            sx={{
              fontSize: 60,
              mb: 2,
              color: "text.secondary",
            }}
          />

          <Typography variant="h6" gutterBottom>
            No products found
          </Typography>

          <Typography
            color="text.secondary"
            sx={{
              mb: 3,
            }}
          >
            There are no products matching your search.
          </Typography>

          {isAdmin && (
            <Button
              variant="contained"
              onClick={() => navigate("/admin/products/new")}
            >
              Create Product
            </Button>
          )}
        </Paper>
      )}

      {isAdmin && !isMobile && (
        <TableContainer
          component={Paper}
          sx={{
            borderRadius: 3,
            overflowX: "auto",
          }}
        >
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Name</TableCell>

                <TableCell sx={{ fontWeight: "bold" }}>Description</TableCell>

                <TableCell align="right" sx={{ fontWeight: "bold" }}>
                  Price
                </TableCell>

                <TableCell align="center" sx={{ fontWeight: "bold" }}>
                  Stock
                </TableCell>

                <TableCell align="center" sx={{ fontWeight: "bold" }}>
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {products.map((product) => (
                <TableRow hover key={product.id}>
                  <TableCell>{product.name}</TableCell>

                  <TableCell
                    sx={{
                      maxWidth: 250,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {product.description}
                  </TableCell>

                  <TableCell align="right">
                    {new Intl.NumberFormat("es-CO", {
                      style: "currency",
                      currency: "COP",
                    }).format(product.price)}
                  </TableCell>

                  <TableCell align="center">
                    <Chip
                      label={product.stock}
                      color={product.stock > 0 ? "success" : "error"}
                    />
                  </TableCell>

                  <TableCell align="center">
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "center",
                        gap: 1,
                      }}
                    >
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => editProduct(product.id)}
                      >
                        Edit
                      </Button>

                      <Button
                        variant="contained"
                        color="error"
                        size="small"
                        onClick={() => removeProduct(product.id)}
                      >
                        Delete
                      </Button>
                    </Box>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {isAdmin && isMobile && (
        <Box
          sx={{
            display: "grid",
            gap: 2,
          }}
        >
          {products.map((product) => (
            <Card key={product.id}>
              <CardContent>
                {product.name}

                <Typography
                  color="text.secondary"
                  sx={{
                    mt: 1,
                  }}
                >
                  {product.description}
                </Typography>

                <Typography
                  sx={{
                    mt: 2,
                    fontWeight: "bold",
                  }}
                >
                  {new Intl.NumberFormat("es-CO", {
                    style: "currency",
                    currency: "COP",
                  }).format(product.price)}
                </Typography>

                <Chip
                  sx={{
                    mt: 2,
                  }}
                  label={`Stock: ${product.stock}`}
                  color={product.stock > 0 ? "success" : "error"}
                />
              </CardContent>

              <CardActions
                sx={{
                  p: 2,
                  pt: 0,
                  gap: 1,
                }}
              >
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={() => editProduct(product.id)}
                >
                  Edit
                </Button>

                <Button
                  fullWidth
                  variant="contained"
                  color="error"
                  onClick={() => removeProduct(product.id)}
                >
                  Delete
                </Button>
              </CardActions>
            </Card>
          ))}
        </Box>
      )}
      {isCustomer && (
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
                <h4>{product.name}</h4>

                <Typography color="text.secondary">
                  {product.description}
                </Typography>

                <Typography
                  sx={{
                    mt: 2,
                    fontWeight: "bold",
                  }}
                >
                  {new Intl.NumberFormat("es-CO", {
                    style: "currency",
                    currency: "COP",
                  }).format(product.price)}
                </Typography>

                <Typography>Stock: {product.stock}</Typography>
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
    </Container>
  );
}

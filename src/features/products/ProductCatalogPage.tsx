import { useEffect } from "react";

import {
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  CircularProgress,
  Alert,
} from "@mui/material";

import Grid from "@mui/material/Grid";

import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

import { useAppDispatch, useAppSelector } from "../../app/hooks";

import { fetchProducts } from "./productSlice";

import { addToCart } from "../cart/cartSlice";

export default function ProductCatalogPage() {
  const dispatch = useAppDispatch();

  const { products, loading, error } = useAppSelector(
    (state) => state.products,
  );

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  if (loading) {
    return (
      <Container
        sx={{
          mt: 5,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CircularProgress />
      </Container>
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
          mb: 3,
          fontWeight: 700,
          fontSize: {
            xs: "1.8rem",
            md: "2.2rem",
          },
        }}
      >
        Products
      </Typography>

      {error && (
        <Alert
          severity="error"
          sx={{
            mb: 3,
          }}
        >
          {error}
        </Alert>
      )}

      <Grid container spacing={3}>
        {products.map((product) => (
          <Grid
            key={product.id}
            size={{
              xs: 12,
              sm: 6,
              md: 4,
              lg: 3,
            }}
          >
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                borderRadius: 3,
              }}
            >
              <CardContent
                sx={{
                  flexGrow: 1,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                  }}
                >
                  {product.name}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mt: 1,
                    minHeight: 45,
                  }}
                >
                  {product.description}
                </Typography>

                <Typography
                  sx={{
                    mt: 2,
                    fontWeight: 700,
                    fontSize: "1.2rem",
                  }}
                >
                  {new Intl.NumberFormat("es-CO", {
                    style: "currency",
                    currency: "COP",
                  }).format(product.price)}
                </Typography>

                <Typography
                  sx={{
                    mt: 1,
                  }}
                >
                  Stock: {product.stock}
                </Typography>
              </CardContent>

              <CardActions>
                <Button
                  fullWidth
                  variant="contained"
                  startIcon={<ShoppingCartIcon />}
                  disabled={product.stock <= 0}
                  onClick={() => {
                    dispatch(
                      addToCart({
                        productId: product.id,

                        name: product.name,

                        price: product.price,

                        quantity: 1,
                      }),
                    );
                  }}
                >
                  {product.stock <= 0 ? "Out of stock" : "Add Cart"}
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

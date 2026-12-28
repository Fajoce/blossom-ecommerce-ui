import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import {
  Container,
  Typography,
  TextField,
  Button,
  CircularProgress,
  Alert,
  Box,
  Paper,
  MenuItem,
} from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../app/hooks";

import { fetchProductById, updateProductAction } from "./productSlice";

import { fetchCategories } from "../categories/categorySlice";

export default function EditProductPage() {
  const { id } = useParams();

  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  const { selectedProduct, loading, error } = useAppSelector(
    (state) => state.products,
  );

  const { categories } = useAppSelector((state) => state.categories);

  const [name, setName] = useState("");

  const [description, setDescription] = useState("");

  const [price, setPrice] = useState("");

  const [stock, setStock] = useState("");

  const [categoryId, setCategoryId] = useState<number>(0);

  const [saving, setSaving] = useState(false);

  const [submitError, setSubmitError] = useState("");

  const [validationError, setValidationError] = useState("");

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(Number(id)));
    }

    dispatch(fetchCategories());
  }, [id, dispatch]);

  useEffect(() => {
    if (selectedProduct) {
      setName(selectedProduct.name);

      setDescription(selectedProduct.description);

      setPrice(String(selectedProduct.price));

      setStock(String(selectedProduct.stock));

      setCategoryId(selectedProduct.categoryId);
    }
  }, [selectedProduct]);

  const validate = () => {
    if (!name.trim()) {
      setValidationError("Name is required");

      return false;
    }

    if (Number(price) <= 0) {
      setValidationError("Price must be greater than zero");

      return false;
    }

    if (Number(stock) < 0) {
      setValidationError("Stock cannot be negative");

      return false;
    }

    if (categoryId === 0) {
      setValidationError("Category is required");

      return false;
    }

    setValidationError("");

    return true;
  };

  const save = async () => {
    if (!id) {
      return;
    }

    if (!validate()) {
      return;
    }

    try {
      setSaving(true);

      setSubmitError("");

      await dispatch(
        updateProductAction({
          id: Number(id),

          request: {
            name,

            description,

            price: Number(price),

            stock: Number(stock),

            categoryId,
          },
        }),
      ).unwrap();

      navigate(
        "/products",

        {
          state: {
            message: "Product updated successfully",
          },
        },
      );
    } catch (error: any) {
      console.error("UPDATE PRODUCT ERROR", error);

      setSubmitError(error?.message || "Error updating product");
    } finally {
      setSaving(false);
    }
  };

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

        <Typography>Loading product...</Typography>
      </Box>
    );
  }

  return (
    <Container
      maxWidth="sm"
      sx={{
        mt: 6,

        display: "flex",

        justifyContent: "center",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,

          width: "100%",

          borderRadius: 3,
        }}
      >
        <Typography
          variant="h4"
          sx={{
            textAlign: "center",

            mb: 3,

            fontWeight: 700,
          }}
        >
          Edit Product
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        {submitError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {submitError}
          </Alert>
        )}

        {validationError && (
          <Alert severity="warning" sx={{ mb: 2 }}>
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
            label="Name"
            value={name}
            disabled={saving}
            onChange={(e) => setName(e.target.value)}
          />

          <TextField
            label="Description"
            multiline
            rows={3}
            value={description}
            disabled={saving}
            onChange={(e) => setDescription(e.target.value)}
          />

          <TextField
            label="Price"
            type="number"
            value={price}
            disabled={saving}
            onChange={(e) => setPrice(e.target.value)}
          />

          <TextField
            label="Stock"
            type="number"
            value={stock}
            disabled={saving}
            onChange={(e) => setStock(e.target.value)}
          />

          <TextField
            select
            label="Category"
            value={categoryId}
            disabled={saving}
            onChange={(e) => setCategoryId(Number(e.target.value))}
          >
            {categories.map((category) => (
              <MenuItem key={category.id} value={category.id}>
                {category.name}
              </MenuItem>
            ))}
          </TextField>

          <Box
            sx={{
              display: "flex",

              justifyContent: "space-between",
            }}
          >
            <Button
              variant="outlined"
              disabled={saving}
              onClick={() => navigate("/products")}
            >
              Cancel
            </Button>

            <Button variant="contained" disabled={saving} onClick={save}>
              {saving ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                "Save Changes"
              )}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}

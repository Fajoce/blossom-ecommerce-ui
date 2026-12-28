import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  Paper,
  MenuItem,
  Alert,
  CircularProgress,
} from "@mui/material";

import { useAppDispatch, useAppSelector } from "../../app/hooks";

import { createProductAction } from "./productSlice";

import { fetchCategories } from "../categories/categorySlice";

export default function CreateProductPage() {
  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  const { categories } = useAppSelector((state) => state.categories);

  const [name, setName] = useState("");

  const [description, setDescription] = useState("");

  const [price, setPrice] = useState("");

  const [stock, setStock] = useState("");

  const [categoryId, setCategoryId] = useState<number>(0);

  const [saving, setSaving] = useState(false);

  const [submitError, setSubmitError] = useState("");

  const [errors, setErrors] = useState({
    name: "",

    description: "",

    price: "",

    stock: "",

    categoryId: "",
  });

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  const validate = () => {
    const newErrors = {
      name: "",

      description: "",

      price: "",

      stock: "",

      categoryId: "",
    };

    if (!name.trim()) {
      newErrors.name = "Name is required";
    } else if (name.trim().length < 3) {
      newErrors.name = "Name must have at least 3 characters";
    }

    if (!description.trim()) {
      newErrors.description = "Description is required";
    }

    const priceNumber = Number(price);

    if (!price) {
      newErrors.price = "Price is required";
    } else if (priceNumber <= 0) {
      newErrors.price = "Price must be greater than zero";
    }

    const stockNumber = Number(stock);

    if (stock === "") {
      newErrors.stock = "Stock is required";
    } else if (stockNumber < 0) {
      newErrors.stock = "Stock cannot be negative";
    }

    if (categoryId === 0) {
      newErrors.categoryId = "Category is required";
    }

    setErrors(newErrors);

    return Object.values(newErrors).every((error) => error === "");
  };

  const save = async () => {
    if (!validate()) {
      return;
    }

    try {
      setSaving(true);

      setSubmitError("");

      await dispatch(
        createProductAction({
          name,

          description,

          price: Number(price),

          stock: Number(stock),

          categoryId,
        }),
      ).unwrap();

      navigate("/products", {
        state: {
          message: "Product created successfully",
        },
      });
    } catch (error: any) {
      console.error("CREATE PRODUCT ERROR", error);

      setSubmitError(error?.message || "Error creating product");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container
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

          maxWidth: 600,

          borderRadius: 3,
        }}
      >
        <Typography
          variant="h4"
          gutterBottom
          sx={{
            textAlign: "center",
          }}
        >
          New Product
        </Typography>

        {submitError && (
          <Alert
            severity="error"
            sx={{
              mb: 3,
            }}
          >
            {submitError}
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
            fullWidth
            error={!!errors.name}
            helperText={errors.name}
            onChange={(e) => setName(e.target.value)}
          />

          <TextField
            label="Description"
            multiline
            rows={3}
            value={description}
            fullWidth
            error={!!errors.description}
            helperText={errors.description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <TextField
            label="Price"
            type="number"
            value={price}
            fullWidth
            error={!!errors.price}
            helperText={errors.price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <TextField
            label="Stock"
            type="number"
            value={stock}
            fullWidth
            error={!!errors.stock}
            helperText={errors.stock}
            onChange={(e) => setStock(e.target.value)}
          />

          <TextField
            select
            label="Category"
            value={categoryId}
            fullWidth
            error={!!errors.categoryId}
            helperText={errors.categoryId}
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
              {saving ? <CircularProgress size={24} /> : "Save"}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Container>
  );
}

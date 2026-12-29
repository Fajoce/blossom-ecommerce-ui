import Grid from "@mui/material/Grid";

import DashboardCard from "../../shared/components/DashboardCard";

import {
  Inventory2,
  ShoppingCart,
  AttachMoney,
  People,
} from "@mui/icons-material";

import { useAppSelector } from "../../app/hooks";

export default function AdminDashboard() {

  const { products } = useAppSelector(
    state => state.products
  );

  const totalProducts = products.length;

  const outOfStock =
    products.filter(p => p.stock === 0).length;

  return (

    <Grid container spacing={3} sx={{ mb: 4 }}>

      <Grid size={{ xs: 12, md: 3 }}>
        <DashboardCard
          title="Products"
          value={totalProducts}
          icon={<Inventory2 />}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 3 }}>
        <DashboardCard
          title="Out of Stock"
          value={outOfStock}
          color="#d32f2f"
          icon={<ShoppingCart />}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 3 }}>
        <DashboardCard
          title="Sales"
          value="$0"
          color="#2e7d32"
          icon={<AttachMoney />}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 3 }}>
        <DashboardCard
          title="Users"
          value="-"
          color="#6a1b9a"
          icon={<People />}
        />
      </Grid>

    </Grid>

  );
}
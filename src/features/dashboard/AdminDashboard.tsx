import Grid from "@mui/material/Grid";

import DashboardCard from "../../shared/components/DashboardCard";
import SalesChart from "../../shared/components/SalesChart";
import RecentOrders from "./RecentOrders";
import { fetchRecentOrders } from "./dashboardSlice";

import { useEffect } from "react";

import { fetchDashboard } from "./dashboardSlice";

import {
  Inventory2,
  ShoppingCart,
  AttachMoney,
  People,
} from "@mui/icons-material";

import { useAppDispatch, useAppSelector } from "../../app/hooks";

export default function AdminDashboard() {
  const dispatch = useAppDispatch();

  const { data, loading, error } = useAppSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(fetchDashboard());

    dispatch(fetchRecentOrders());
  }, [dispatch]);
console.log("ADMIN DASHBOARD RENDER");


  return (
    <>
      <Grid
        container
        spacing={3}
        sx={{
          mb: 4,
        }}
      >
        <Grid size={{ xs: 12, md: 3 }}>
          <DashboardCard
            title="Products"
            value={data?.totalProducts ?? 0}
            color="#1976d2"
            icon={<Inventory2 />}
          />
        </Grid>
        <Grid size={{ xs: 12, md: 3 }}>
          <DashboardCard
            title="Total Orders"
            value={data?.totalOrders ?? 0}
            color="#1976d2"
            icon={<Inventory2 />}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <DashboardCard
            title="Out of Stock"
            value={data?.outOfStock ?? 0}
            color="#d32f2f"
            icon={<ShoppingCart />}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <DashboardCard
            title="Sales"
            value={new Intl.NumberFormat("es-CO", {
              style: "currency",
              currency: "COP",
              maximumFractionDigits: 0,
            }).format(data?.totalSales ?? 0)}
            color="#2e7d32"
            icon={<AttachMoney />}
          />
        </Grid>

        <Grid size={{ xs: 12, md: 3 }}>
          <DashboardCard
            title="Users"
            value={data?.totalUsers ?? 0}
            color="#6a1b9a"
            icon={<People />}
          />
        </Grid>
      </Grid>

      <SalesChart />

      <RecentOrders  />
      
    </>
  );
}

import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

import { useAppSelector } from "../../app/hooks";

export default function RecentOrders() {
    console.log("RECENT ORDERS COMPONENT RENDER");
  const dashboard = useAppSelector(
  (state) => state.dashboard
);

console.log(
  "DASHBOARD STATE:",
  dashboard
);

const { recentOrders } = dashboard;
console.log(
  "RECENT ORDERS STATE:",
  recentOrders
);

  return (
    <Paper
      sx={{
        mt: 4,
        p: 3,
        borderRadius: 3,
      }}
    >
      <Typography
        sx={{
          mb: 3,
          fontWeight: 700,
        }}
      >
        Recent Orders
      </Typography>

      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Order</TableCell>

              <TableCell>Products</TableCell>

              <TableCell>Items</TableCell>

              <TableCell>Total</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {recentOrders.map((order) => {
              const total = order.items.reduce(
                (sum, item) => sum + item.subtotal,
                0,
              );

              const quantity = order.items.reduce(
                (sum, item) => sum + item.quantity,
                0,
              );

              return (
                <TableRow key={order.id}>
                  <TableCell>#{order.id}</TableCell>

                  <TableCell>
                    {order.items.map((item) => item.product.name).join(", ")}
                  </TableCell>

                  <TableCell>{quantity}</TableCell>

                  <TableCell>
                    {new Intl.NumberFormat("es-CO", {
                      style: "currency",
                      currency: "COP",
                      maximumFractionDigits: 0,
                    }).format(total)}
                  </TableCell>
                </TableRow>
              );
            })}

            {recentOrders.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No recent orders
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}

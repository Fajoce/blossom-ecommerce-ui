import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Chip,
} from "@mui/material";

import { useAppSelector } from "../../app/hooks";


export default function RecentOrders() {

  const { orders } = useAppSelector(
    (state) => state.orders
  );


  const recentOrders = [...orders]
    .slice(0, 5);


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
          fontSize: "1.2rem",
        }}
      >
        Recent Orders
      </Typography>


      <TableContainer>

        <Table>

          <TableHead>

            <TableRow>

              <TableCell>
                Order
              </TableCell>

              <TableCell>
                Customer
              </TableCell>

              <TableCell>
                Total
              </TableCell>

              <TableCell>
                Status
              </TableCell>

            </TableRow>

          </TableHead>


          <TableBody>

            {recentOrders.map((order) => (

              <TableRow
                key={order.id}
                hover
              >

                <TableCell>
                  #{order.id}
                </TableCell>


                <TableCell>
                  {order.user?.email ?? "Customer"}
                </TableCell>


                <TableCell>
                  {new Intl.NumberFormat(
                    "es-CO",
                    {
                      style: "currency",
                      currency: "COP",
                    }
                  ).format(
                    Number(order.total ?? 0)
                  )}
                </TableCell>


                <TableCell>

                  <Chip
                    label={order.status}
                    color={
                      order.status === "PAID"
                        ? "success"
                        : "warning"
                    }
                    size="small"
                  />

                </TableCell>


              </TableRow>

            ))}


            {recentOrders.length === 0 && (

              <TableRow>

                <TableCell
                  colSpan={4}
                  align="center"
                >
                  No orders available
                </TableCell>

              </TableRow>

            )}


          </TableBody>


        </Table>

      </TableContainer>


    </Paper>
  );
}
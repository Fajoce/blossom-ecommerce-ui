import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  Paper,
  Typography,
  Box,
} from "@mui/material";


const data = [
  {
    month: "Jan",
    sales: 120000,
  },
  {
    month: "Feb",
    sales: 250000,
  },
  {
    month: "Mar",
    sales: 180000,
  },
  {
    month: "Apr",
    sales: 420000,
  },
  {
    month: "May",
    sales: 350000,
  },
];


export default function SalesChart() {

  return (
    <Paper
      sx={{
        p: 3,
        borderRadius: 3,
        height: 350,
      }}
    >

      <Typography
        variant="h6"
        sx={{
          mb: 3,
          fontWeight: 700,
        }}
      >
        Sales Overview
      </Typography>


      <Box
        sx={{
          width: "100%",
          height: 260,
        }}
      >

        <ResponsiveContainer>

          <LineChart data={data}>

            <CartesianGrid />

            <XAxis
              dataKey="month"
            />

            <YAxis />

            <Tooltip
              formatter={(value) =>
                new Intl.NumberFormat(
                  "es-CO",
                  {
                    style: "currency",
                    currency: "COP",
                  }
                ).format(Number(value))
              }
            />

            <Line
              type="monotone"
              dataKey="sales"
              strokeWidth={3}
            />

          </LineChart>

        </ResponsiveContainer>

      </Box>

    </Paper>
  );
}
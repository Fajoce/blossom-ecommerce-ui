import type { ReactNode } from "react";
import Box from "@mui/material/Box";
import { Card, CardContent, Typography } from "@mui/material";

interface DashboardCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  color?: string;
}

export default function DashboardCard({
  title,
  value,
  icon,
  color = "#1976d2",
}: DashboardCardProps) {
  return (
    <Card
      sx={{
        borderRadius: 3,
        height: "100%",
      }}
    >
      <CardContent>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box>
            <Typography variant="body2" color="text.secondary">
              {title}
            </Typography>

            <Typography
              variant="h4"
              sx={{
                mt: 1,
                fontWeight: 700,
              }}
            >
              {value}
            </Typography>
          </Box>

          <Box
            sx={{
              bgcolor: color,
              color: "white",
              borderRadius: 2,
              p: 1.5,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

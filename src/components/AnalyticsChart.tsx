import { Card, CardContent } from "@/components/ui/card";
import {
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import type { ChartDataPoint } from "@/types/dashboard-types";
import {
  CHART_CONFIG,
  CHART_Y_AXIS_TICKS,
  CHART_MARGIN,
} from "@/constants/dashboard-constants";

interface AnalyticsChartProps {
  data: ChartDataPoint[];
}

export const AnalyticsChart = ({ data }: AnalyticsChartProps) => {
  return (
    <Card className="shadow-md">
      <CardContent className="p-6">
        <ChartContainer config={CHART_CONFIG} className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={CHART_MARGIN}>
              <CartesianGrid
                stroke="#d1d5db"
                vertical={true}
                horizontal={true}
              />
              <XAxis
                dataKey="name"
                tickLine={false}
                axisLine={false}
                className="text-xs text-muted-foreground"
              />
              <YAxis
                tickLine={false}
                axisLine={false}
                className="text-xs text-muted-foreground"
                ticks={CHART_Y_AXIS_TICKS}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="value2"
                stroke={CHART_CONFIG.value2.color}
                strokeWidth={2.5}
                dot={{ r: 4, fill: CHART_CONFIG.value2.color, strokeWidth: 0 }}
                activeDot={{ r: 5 }}
              />
              <Line
                type="monotone"
                dataKey="value1"
                stroke={CHART_CONFIG.value1.color}
                strokeWidth={2.5}
                dot={{ r: 4, fill: CHART_CONFIG.value1.color, strokeWidth: 0 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
};

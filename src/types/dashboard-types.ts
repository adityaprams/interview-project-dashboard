export interface StatCard {
  id: string;
  title: string;
  value: number;
  icon: "message" | "grid";
  type: "progress" | "circular";
  progressValue?: number;
  progressLabel?: string;
  circularValue?: number;
  dailyGoal?: number;
  weeklyCount?: number;
}

export interface ChartDataPoint {
  name: string;
  value1: number;
  value2: number;
}

export interface ChartConfig {
  [key: string]: {
    label: string;
    color: string;
  };
}

export interface DashboardData {
  stats: StatCard[];
  chartData: ChartDataPoint[];
}

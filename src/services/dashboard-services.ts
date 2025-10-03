import type {
  DashboardData,
  StatCard,
  ChartDataPoint,
} from "@/types/dashboard-types";

export class DashboardService {
  static getStatsData(): StatCard[] {
    return [
      {
        id: "new-message-1",
        title: "New Message",
        value: 85,
        icon: "message",
        type: "progress",
        progressValue: 75,
        progressLabel: "Response Rate",
      },
      {
        id: "leads",
        title: "Leads",
        value: 85,
        icon: "grid",
        type: "circular",
        circularValue: 63,
        dailyGoal: 60,
        weeklyCount: 72,
      },
      {
        id: "new-message-2",
        title: "New Message",
        value: 85,
        icon: "message",
        type: "progress",
        progressValue: 75,
        progressLabel: "Response Rate",
      },
    ];
  }

  static getChartData(): ChartDataPoint[] {
    return [
      { name: "Text", value1: 550, value2: 600 },
      { name: "Text", value1: 1000, value2: 930 },
      { name: "Text", value1: 50, value2: 320 },
      { name: "Text", value1: 150, value2: 360 },
      { name: "Text", value1: 760, value2: 650 },
      { name: "Text", value1: 310, value2: 50 },
      { name: "Text", value1: 110, value2: 60 },
      { name: "Text", value1: 830, value2: 150 },
      { name: "Text", value1: 560, value2: 650 },
      { name: "Text", value1: 220, value2: 830 },
      { name: "Text", value1: 400, value2: 60 },
      { name: "Text", value1: 410, value2: 900 },
      { name: "Text", value1: 10, value2: 250 },
      { name: "Text", value1: 850, value2: 280 },
      { name: "Text", value1: 700, value2: 930 },
    ];
  }

  static getDashboardData(): DashboardData {
    return {
      stats: this.getStatsData(),
      chartData: this.getChartData(),
    };
  }
}

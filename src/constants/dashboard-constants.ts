import type { ChartConfig } from "@/types/dashboard-types";

export const CHART_CONFIG: ChartConfig = {
  value1: {
    label: "Series 1",
    color: "#2563EB",
  },
  value2: {
    label: "Series 2",
    color: "#BFDBFE",
  },
};

export const CHART_Y_AXIS_TICKS = [0, 250, 500, 750, 1000, 1250];

export const CHART_MARGIN = { top: 5, right: 10, left: 10, bottom: 5 };

export const NAV_LINKS = [
  { label: "home", href: "/" },
  { label: "support", href: "/support" },
  { label: "my account", href: "/account" },
];

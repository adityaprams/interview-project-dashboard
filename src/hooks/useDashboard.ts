import { useState, useEffect } from "react";
import type { DashboardData } from "@/types/dashboard-types";
import { DashboardService } from "@/services/dashboard-services";

export function useDashboardData() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    try {
      const dashboardData = DashboardService.getDashboardData();
      setData(dashboardData);
      setIsLoading(false);
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error("Failed to load dashboard data")
      );
      setIsLoading(false);
    }
  }, []);

  return { data, isLoading, error };
}

import { AnalyticsChart } from "@/components/AnalyticsChart";
import { DashboardHeader } from "@/components/DashboardHeader";
import { Sidebar } from "@/components/Sidebar";
import { StatsCards } from "@/components/StatsCards";
import { useDashboardData } from "@/hooks/useDashboard";

const DashboardPage = () => {
  const { data, isLoading, error } = useDashboardData();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-destructive">
          Error loading dashboard: {error.message}
        </p>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background container mx-auto">
      <DashboardHeader />
      <div className="flex container mx-auto px-4 md:px-20">
        <Sidebar />
        <main className="flex-1 p-8">
          <StatsCards stats={data.stats} />
          <AnalyticsChart data={data.chartData} />
        </main>
      </div>
    </div>
  );
};

export default DashboardPage;

import { MessageSquare, Grid3x3 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { StatCard as StatCardType } from "@/types/dashboard-types";

interface StatsCardsProps {
  stats: StatCardType[];
}

export function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="mb-8 grid gap-6 md:grid-cols-3">
      {stats.map((stat) => (
        <StatCard key={stat.id} stat={stat} />
      ))}
    </div>
  );
}

function StatCard({ stat }: { stat: StatCardType }) {
  const Icon = stat.icon === "message" ? MessageSquare : Grid3x3;

  return (
    <Card className="shadow-md">
      <CardContent className="p-6">
        <div className="mb-6 flex items-start justify-between">
          <div>
            <p className="mb-1 text-sm font-medium text-foreground font-aileron">
              {stat.title}
            </p>
            <p className="text-5xl font-bold leading-none font-aileron">
              {stat.value}
            </p>
          </div>
          <div className="rounded-lg bg-muted/50 p-2">
            <Icon className="h-5 w-5 text-foreground" />
          </div>
        </div>

        {stat.type === "progress" && stat.progressValue !== undefined && (
          <div className="space-y-2">
            <div className="relative">
              <Progress value={stat.progressValue} className="h-2" />
              <div
                className="absolute -top-6 flex items-center"
                style={{
                  left: `${stat.progressValue}%`,
                  transform: "translateX(-50%)",
                }}
              >
                <span className="text-sm font-bold text-foreground">
                  {stat.progressValue}%
                </span>
              </div>
            </div>
            <p className="text-sm font-bold text-foreground font-aileron">
              {stat.progressLabel}
            </p>
          </div>
        )}

        {stat.type === "circular" && stat.circularValue !== undefined && (
          <div className="flex items-center justify-between font-aileron">
            <div className="space-y-1">
              <p className="text-sm text-foreground">
                <span className="font-bold">{stat.dailyGoal}%</span> Daily Goal
              </p>
              <p className="text-sm text-foreground">
                <span className="font-bold">{stat.weeklyCount}</span> This week
              </p>
            </div>
            <CircularProgress value={stat.circularValue} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function CircularProgress({ value }: { value: number }) {
  const radius = 32;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - value / 100);

  return (
    <div className="relative h-20 w-20">
      <svg className="h-20 w-20 -rotate-90 transform">
        <circle
          cx="40"
          cy="40"
          r={radius}
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          className="text-muted/30"
        />
        <circle
          cx="40"
          cy="40"
          r={radius}
          stroke="currentColor"
          strokeWidth="8"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="text-primary"
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-bold">{value}%</span>
      </div>
    </div>
  );
}

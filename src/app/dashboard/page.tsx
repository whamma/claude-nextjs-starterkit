'use client'

import { StatsCard } from '@/components/dashboard/stats-card'
import { OverviewChart } from '@/components/dashboard/overview-chart'
import { RecentActivity } from '@/components/dashboard/recent-activity'
import { dashboardStats, monthlyChartData, mockActivities } from '@/data/mock-users'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">대시보드</h1>
        <p className="text-muted-foreground">
          주요 지표와 최근 활동을 확인하세요
        </p>
      </div>

      {/* 통계 카드 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {dashboardStats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* 차트 & 활동 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="lg:col-span-4">
          <OverviewChart data={monthlyChartData} />
        </div>
        <div className="lg:col-span-3">
          <RecentActivity activities={mockActivities} />
        </div>
      </div>
    </div>
  )
}


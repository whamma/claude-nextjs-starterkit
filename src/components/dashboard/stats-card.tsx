import { TrendingDown, TrendingUp, Minus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { StatItem } from '@/types'

interface StatsCardProps extends StatItem {}

export function StatsCard({
  title,
  value,
  description,
  change,
  changeType = 'neutral',
  icon: Icon,
}: StatsCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold">{value}</div>
        {(description || change !== undefined) && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            {change !== undefined && (
              <span
                className={cn(
                  'flex items-center',
                  changeType === 'positive' && 'text-green-600',
                  changeType === 'negative' && 'text-red-600'
                )}
              >
                {changeType === 'positive' && (
                  <TrendingUp className="mr-1 h-3 w-3" />
                )}
                {changeType === 'negative' && (
                  <TrendingDown className="mr-1 h-3 w-3" />
                )}
                {changeType === 'neutral' && <Minus className="mr-1 h-3 w-3" />}
                {change > 0 ? '+' : ''}
                {change}%
              </span>
            )}
            {description && <span className="ml-1">{description}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  )
}

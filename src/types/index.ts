// 사용자 타입
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'admin' | 'user'
  status: 'active' | 'inactive'
  createdAt: Date
}

// 네비게이션 아이템 타입
export interface NavItem {
  title: string
  href: string
  icon: React.ComponentType<{ className?: string }>
  disabled?: boolean
}

// 대시보드 통계 타입
export interface StatItem {
  title: string
  value: string | number
  description?: string
  change?: number
  changeType?: 'positive' | 'negative' | 'neutral'
  icon: React.ComponentType<{ className?: string }>
}

// 차트 데이터 타입
export interface ChartData {
  name: string
  value?: number
  [key: string]: string | number | undefined
}

// 활동 로그 타입
export interface Activity {
  id: string
  user: {
    name: string
    avatar?: string
  }
  action: string
  target?: string
  timestamp: Date
}

// 테이블 컬럼 메타 타입
export interface ColumnMeta {
  headerClassName?: string
  cellClassName?: string
}

// 페이지네이션 타입
export interface PaginationState {
  pageIndex: number
  pageSize: number
}

// API 응답 타입
export interface ApiResponse<T> {
  data: T
  success: boolean
  message?: string
}

// 폼 상태 타입
export interface FormState {
  isLoading: boolean
  isSuccess: boolean
  error: string | null
}

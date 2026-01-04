'use client'

import { DataTable } from '@/components/tables/data-table'
import { usersColumns } from '@/components/tables/columns/users-columns'
import { mockUsers } from '@/data/mock-users'

export default function UsersPage() {
  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">사용자 관리</h1>
        <p className="text-muted-foreground">
          시스템에 등록된 사용자 목록을 관리합니다
        </p>
      </div>

      {/* 데이터 테이블 */}
      <DataTable
        columns={usersColumns}
        data={mockUsers}
        searchKey="email"
        searchPlaceholder="이메일로 검색..."
      />
    </div>
  )
}


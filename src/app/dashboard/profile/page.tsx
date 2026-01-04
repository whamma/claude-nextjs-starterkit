'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ProfileForm } from '@/components/forms/profile-form'
import { useAuthStore } from '@/store/auth-store'

export default function ProfilePage() {
  const { user } = useAuthStore()

  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">프로필</h1>
        <p className="text-muted-foreground">
          계정 정보를 확인하고 수정할 수 있습니다
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {/* 프로필 카드 */}
        <Card>
          <CardHeader className="text-center">
            <Avatar className="mx-auto h-24 w-24">
              <AvatarImage src={user?.avatar} alt={user?.name} />
              <AvatarFallback className="text-2xl">
                {user?.name?.charAt(0) || 'U'}
              </AvatarFallback>
            </Avatar>
            <CardTitle className="mt-4">{user?.name || '사용자'}</CardTitle>
            <CardDescription>{user?.email || 'user@example.com'}</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <p className="text-sm text-muted-foreground">
              {user?.role === 'admin' ? '관리자' : '일반 사용자'}
            </p>
          </CardContent>
        </Card>

        {/* 프로필 수정 폼 */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle>프로필 수정</CardTitle>
            <CardDescription>
              아래 정보를 수정하여 프로필을 업데이트하세요
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ProfileForm />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}


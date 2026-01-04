import type { Metadata } from 'next'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { RegisterForm } from '@/components/forms/register-form'

export const metadata: Metadata = {
  title: '회원가입 - Next.js 스타터킷',
  description: '새 계정을 만드세요',
}

export default function RegisterPage() {
  return (
    <Card>
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">
          회원가입
        </CardTitle>
        <CardDescription className="text-center">
          아래 정보를 입력하여 계정을 만드세요
        </CardDescription>
      </CardHeader>
      <CardContent>
        <RegisterForm />
      </CardContent>
      <CardFooter className="flex flex-col space-y-4">
        <div className="text-sm text-center text-muted-foreground">
          이미 계정이 있으신가요?{' '}
          <Link
            href="/login"
            className="text-primary underline-offset-4 hover:underline"
          >
            로그인
          </Link>
        </div>
      </CardFooter>
    </Card>
  )
}

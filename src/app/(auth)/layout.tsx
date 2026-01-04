import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '인증 - Next.js 스타터킷',
}

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/50">
      <div className="w-full max-w-md p-4">
        {children}
      </div>
    </div>
  )
}

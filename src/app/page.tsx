import Link from 'next/link'
import { ArrowRight, CheckCircle, Zap, Shield, Smartphone } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { PublicHeader } from '@/components/layout/public-header'
import { Footer } from '@/components/layout/footer'

const features = [
  {
    icon: Zap,
    title: '빠른 개발',
    description: 'Next.js 16와 React 19를 기반으로 빠르게 웹 애플리케이션을 개발할 수 있습니다.',
  },
  {
    icon: Shield,
    title: '타입 안정성',
    description: 'TypeScript와 Zod를 활용하여 런타임 에러를 최소화합니다.',
  },
  {
    icon: Smartphone,
    title: '반응형 디자인',
    description: 'Tailwind CSS로 모든 디바이스에서 완벽하게 동작하는 UI를 제공합니다.',
  },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <PublicHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-24 md:py-32">
          <div className="flex flex-col items-center text-center space-y-8">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              빠르게 시작하는
              <br />
              <span className="text-primary">Next.js 스타터킷</span>
            </h1>
            <p className="max-w-2xl text-lg text-muted-foreground md:text-xl">
              Next.js, TypeScript, Tailwind CSS, shadcn/ui를 기반으로 한
              모던 웹 애플리케이션 스타터킷입니다.
              SaaS 대시보드를 빠르게 구축하세요.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" asChild>
                <Link href="/register">
                  무료로 시작하기
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/dashboard">
                  데모 보기
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="container mx-auto px-4 py-24 bg-muted/50">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              주요 기능
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              생산성을 높여주는 다양한 기능을 제공합니다
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardHeader>
                  <feature.icon className="h-10 w-10 text-primary mb-2" />
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="container mx-auto px-4 py-24">
          <div className="text-center space-y-4 mb-12">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              기술 스택
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              최신 기술로 구성된 검증된 스택
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[
              'Next.js 16',
              'React 19',
              'TypeScript',
              'Tailwind CSS',
              'shadcn/ui',
              'Zustand',
              'React Hook Form',
              'Zod',
              'TanStack Table',
              'TanStack Query',
              'Recharts',
              'Lucide Icons',
            ].map((tech) => (
              <div
                key={tech}
                className="flex items-center gap-2 p-3 rounded-lg border bg-card"
              >
                <CheckCircle className="h-4 w-4 text-green-500" />
                <span className="font-medium">{tech}</span>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 py-24 bg-muted/50">
          <div className="flex flex-col items-center text-center space-y-6">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              지금 바로 시작하세요
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl">
              무료로 시작하고, 필요한 기능을 추가하세요.
              복잡한 설정 없이 바로 개발을 시작할 수 있습니다.
            </p>
            <Button size="lg" asChild>
              <Link href="/register">
                무료로 시작하기
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

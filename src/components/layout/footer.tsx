import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* 브랜드 */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold">스타터킷</h3>
            <p className="text-sm text-muted-foreground">
              빠르게 웹 개발을 시작할 수 있는 Next.js 스타터킷입니다.
            </p>
          </div>

          {/* 제품 */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">제품</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#features" className="hover:text-foreground transition-colors">
                  기능
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="hover:text-foreground transition-colors">
                  요금
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-foreground transition-colors">
                  대시보드
                </Link>
              </li>
            </ul>
          </div>

          {/* 회사 */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">회사</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#about" className="hover:text-foreground transition-colors">
                  소개
                </Link>
              </li>
              <li>
                <Link href="#contact" className="hover:text-foreground transition-colors">
                  문의
                </Link>
              </li>
              <li>
                <Link href="#careers" className="hover:text-foreground transition-colors">
                  채용
                </Link>
              </li>
            </ul>
          </div>

          {/* 법적 */}
          <div className="space-y-4">
            <h4 className="text-sm font-semibold">법적 고지</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#privacy" className="hover:text-foreground transition-colors">
                  개인정보 처리방침
                </Link>
              </li>
              <li>
                <Link href="#terms" className="hover:text-foreground transition-colors">
                  이용약관
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* 저작권 */}
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} 스타터킷. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

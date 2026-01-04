'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Users,
  Settings,
  User,
  ChevronLeft,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  Sidebar as ShadcnSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  useSidebar,
} from '@/components/ui/sidebar'
import type { NavItem } from '@/types'

// 네비게이션 아이템
const navItems: NavItem[] = [
  {
    title: '대시보드',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    title: '사용자',
    href: '/dashboard/users',
    icon: Users,
  },
  {
    title: '프로필',
    href: '/dashboard/profile',
    icon: User,
  },
  {
    title: '설정',
    href: '/dashboard/settings',
    icon: Settings,
  },
]

export function AppSidebar() {
  const pathname = usePathname()
  const { toggleSidebar, state } = useSidebar()

  return (
    <ShadcnSidebar collapsible="icon">
      <SidebarHeader className="border-b">
        <div className="flex items-center justify-between px-2 py-2">
          <Link
            href="/dashboard"
            className={cn(
              'flex items-center space-x-2 font-bold',
              state === 'collapsed' && 'justify-center'
            )}
          >
            {state === 'expanded' ? (
              <span className="text-lg">스타터킷</span>
            ) : (
              <span className="text-lg">S</span>
            )}
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className={cn('h-7 w-7', state === 'collapsed' && 'hidden')}
            onClick={toggleSidebar}
          >
            <ChevronLeft className="h-4 w-4" />
            <span className="sr-only">사이드바 접기</span>
          </Button>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarMenu className="px-2 py-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon

            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  tooltip={item.title}
                >
                  <Link href={item.href}>
                    <Icon className="h-4 w-4" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="border-t">
        <div className="px-2 py-2">
          <p
            className={cn(
              'text-xs text-muted-foreground',
              state === 'collapsed' && 'hidden'
            )}
          >
            © 2024 스타터킷
          </p>
        </div>
      </SidebarFooter>

      <SidebarRail />
    </ShadcnSidebar>
  )
}

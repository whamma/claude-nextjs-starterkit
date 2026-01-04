import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/types'
import { defaultUser } from '@/data/mock-users'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean

  // 액션
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  setUser: (user: User | null) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (email: string, password: string) => {
        set({ isLoading: true })

        // 실제 API 호출 시뮬레이션 (1초 딜레이)
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // 테스트용: 어떤 이메일/비밀번호든 로그인 성공
        // 실제 구현에서는 API 호출 필요
        if (email && password) {
          const user: User = {
            ...defaultUser,
            email,
            name: email.split('@')[0],
          }
          set({ user, isAuthenticated: true, isLoading: false })
        } else {
          set({ isLoading: false })
          throw new Error('이메일과 비밀번호를 입력해주세요')
        }
      },

      register: async (name: string, email: string, password: string) => {
        set({ isLoading: true })

        // 실제 API 호출 시뮬레이션 (1초 딜레이)
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // 테스트용: 어떤 정보든 회원가입 성공
        // 실제 구현에서는 API 호출 필요
        if (name && email && password) {
          const user: User = {
            ...defaultUser,
            id: crypto.randomUUID(),
            name,
            email,
            createdAt: new Date(),
          }
          set({ user, isAuthenticated: true, isLoading: false })
        } else {
          set({ isLoading: false })
          throw new Error('모든 필드를 입력해주세요')
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false })
      },

      setUser: (user) => {
        set({ user, isAuthenticated: !!user })
      },
    }),
    {
      name: 'auth-storage',
      // 브라우저 환경에서만 persist 활성화
      skipHydration: true,
    }
  )
)

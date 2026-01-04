import { create } from 'zustand'
import type { User } from '@/types'
import { mockUsers } from '@/data/mock-users'

interface UserState {
  users: User[]
  isLoading: boolean

  // 액션
  fetchUsers: () => void
  addUser: (user: User) => void
  updateUser: (id: string, data: Partial<User>) => void
  deleteUser: (id: string) => void
  getUserById: (id: string) => User | undefined
}

export const useUserStore = create<UserState>((set, get) => ({
  users: [],
  isLoading: false,

  fetchUsers: () => {
    set({ isLoading: true })

    // 실제 API 호출 시뮬레이션
    setTimeout(() => {
      set({ users: mockUsers, isLoading: false })
    }, 500)
  },

  addUser: (user) => {
    set((state) => ({
      users: [...state.users, user],
    }))
  },

  updateUser: (id, data) => {
    set((state) => ({
      users: state.users.map((user) =>
        user.id === id ? { ...user, ...data } : user
      ),
    }))
  },

  deleteUser: (id) => {
    set((state) => ({
      users: state.users.filter((user) => user.id !== id),
    }))
  },

  getUserById: (id) => {
    return get().users.find((user) => user.id === id)
  },
}))

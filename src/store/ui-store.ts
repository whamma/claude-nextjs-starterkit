import { create } from 'zustand'

interface UIState {
  // 사이드바 상태
  sidebarCollapsed: boolean

  // 모달 상태
  isModalOpen: boolean
  modalContent: React.ReactNode | null

  // 액션
  toggleSidebar: () => void
  setSidebarCollapsed: (collapsed: boolean) => void
  openModal: (content: React.ReactNode) => void
  closeModal: () => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarCollapsed: false,
  isModalOpen: false,
  modalContent: null,

  toggleSidebar: () => {
    set((state) => ({
      sidebarCollapsed: !state.sidebarCollapsed,
    }))
  },

  setSidebarCollapsed: (collapsed) => {
    set({ sidebarCollapsed: collapsed })
  },

  openModal: (content) => {
    set({ isModalOpen: true, modalContent: content })
  },

  closeModal: () => {
    set({ isModalOpen: false, modalContent: null })
  },
}))

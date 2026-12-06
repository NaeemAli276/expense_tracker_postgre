import { create } from 'zustand'
import { User } from '@/constants/types'

interface AuthState {
    user: User | null
    isAuthenticated: boolean
    
    initialise: () => void
    login: (email: string, password: string) => Promise<void>
    register: (email: string, name: string, password: string) => Promise<void>
    logout: () => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({

    user: null,
    isAuthenticated: true,

    initialise: async () => {

    },

    login: async () => {

    },

    register: async () => {

    },

    logout: async () => {}

}))
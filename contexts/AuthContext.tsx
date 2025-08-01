"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export type UserRole = "user" | "professional"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  createdAt: string
  profile?: {
    age?: number
    location?: string
    specialization?: string
    license?: string
    bio?: string
    preferences?: {
      notifications: boolean
      darkMode: boolean
      language: string
    }
  }
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string, role: UserRole) => Promise<boolean>
  register: (userData: Partial<User> & { password: string }) => Promise<boolean>
  logout: () => void
  updateProfile: (updates: Partial<User>) => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Cargar usuario desde localStorage al iniciar
    const savedUser = localStorage.getItem("mentesana_user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string, role: UserRole): Promise<boolean> => {
    setIsLoading(true)

    // Simular llamada a API
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Verificar credenciales mock
    const mockUsers = [
      {
        id: "1",
        email: "usuario@mentesana.com",
        name: "Ana García",
        role: "user" as UserRole,
        avatar: "/placeholder.svg?height=40&width=40",
        createdAt: new Date().toISOString(),
        profile: {
          age: 28,
          location: "Madrid, España",
          bio: "Buscando mejorar mi bienestar mental",
          preferences: {
            notifications: true,
            darkMode: false,
            language: "es",
          },
        },
      },
      {
        id: "2",
        email: "profesional@mentesana.com",
        name: "Dr. Carlos Mendoza",
        role: "professional" as UserRole,
        avatar: "/placeholder.svg?height=40&width=40",
        createdAt: new Date().toISOString(),
        profile: {
          specialization: "Psicología Clínica",
          license: "COL-12345",
          location: "Barcelona, España",
          bio: "Especialista en terapia cognitivo-conductual con 10 años de experiencia",
          preferences: {
            notifications: true,
            darkMode: true,
            language: "es",
          },
        },
      },
    ]

    const foundUser = mockUsers.find((u) => u.email === email && u.role === role)

    if (foundUser && password === "123456") {
      setUser(foundUser)
      localStorage.setItem("mentesana_user", JSON.stringify(foundUser))
      setIsLoading(false)
      return true
    }

    setIsLoading(false)
    return false
  }

  const register = async (userData: Partial<User> & { password: string }): Promise<boolean> => {
    setIsLoading(true)

    // Simular llamada a API
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const newUser: User = {
      id: Date.now().toString(),
      email: userData.email!,
      name: userData.name!,
      role: userData.role!,
      avatar: `/placeholder.svg?height=40&width=40&query=${userData.role === "professional" ? "doctor" : "person"}+avatar`,
      createdAt: new Date().toISOString(),
      profile: {
        preferences: {
          notifications: true,
          darkMode: false,
          language: "es",
        },
        ...userData.profile,
      },
    }

    setUser(newUser)
    localStorage.setItem("mentesana_user", JSON.stringify(newUser))
    setIsLoading(false)
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("mentesana_user")
  }

  const updateProfile = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates }
      setUser(updatedUser)
      localStorage.setItem("mentesana_user", JSON.stringify(updatedUser))
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        updateProfile,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

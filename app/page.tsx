"use client"

import { useAuth } from "@/contexts/AuthContext"
import { AuthScreen } from "@/components/auth/AuthScreen"
import { AppLayout } from "@/components/layout/AppLayout"
import { Dashboard } from "@/components/dashboard/Dashboard"

export default function Home() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-green-50 dark:from-gray-900 dark:to-gray-800">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Cargando MenteSana...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <AuthScreen />
  }

  return (
    <AppLayout>
      <Dashboard />
    </AppLayout>
  )
}

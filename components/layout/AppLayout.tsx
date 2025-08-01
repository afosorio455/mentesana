"use client"

import type React from "react"

import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar"
import { AppSidebar } from "./AppSidebar"
import { Header } from "./Header"

interface AppLayoutProps {
  children: React.ReactNode
}

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <Header />
        <main className="flex-1 p-6 bg-gradient-to-br from-blue-50/50 via-green-50/30 to-purple-50/50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 min-h-screen">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}

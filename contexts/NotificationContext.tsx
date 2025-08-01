"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

export interface Notification {
  id: string
  type: "hydration" | "exercise" | "relaxation" | "break" | "appointment" | "goal" | "social"
  title: string
  message: string
  time: string
  read: boolean
  priority: "low" | "medium" | "high"
  actionUrl?: string
}

interface NotificationContextType {
  notifications: Notification[]
  unreadCount: number
  addNotification: (notification: Omit<Notification, "id" | "read">) => void
  markAsRead: (id: string) => void
  markAllAsRead: () => void
  removeNotification: (id: string) => void
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined)

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([])

  useEffect(() => {
    // Cargar notificaciones mock iniciales
    const mockNotifications: Notification[] = [
      {
        id: "1",
        type: "hydration",
        title: "Recordatorio de hidratación",
        message: "¡Es hora de beber agua! Mantente hidratado para un mejor bienestar.",
        time: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
        read: false,
        priority: "medium",
      },
      {
        id: "2",
        type: "exercise",
        title: "Momento de ejercicio",
        message: "Realiza 5 minutos de estiramiento para relajar tu cuerpo.",
        time: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        read: false,
        priority: "high",
        actionUrl: "/programas-prevencion",
      },
      {
        id: "3",
        type: "appointment",
        title: "Cita programada",
        message: "Tienes una sesión de terapia mañana a las 15:00.",
        time: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
        read: true,
        priority: "high",
      },
      {
        id: "4",
        type: "goal",
        title: "¡Objetivo completado!",
        message: "Has completado tu rutina de meditación diaria. ¡Felicitaciones!",
        time: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        read: false,
        priority: "low",
      },
    ]

    setNotifications(mockNotifications)
  }, [])

  const unreadCount = notifications.filter((n) => !n.read).length

  const addNotification = (notification: Omit<Notification, "id" | "read">) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      read: false,
    }
    setNotifications((prev) => [newNotification, ...prev])
  }

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
  }

  const removeNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        removeNotification,
      }}
    >
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotifications() {
  const context = useContext(NotificationContext)
  if (context === undefined) {
    throw new Error("useNotifications must be used within a NotificationProvider")
  }
  return context
}

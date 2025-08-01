"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import {
  Bell,
  Droplets,
  Heart,
  Brain,
  Clock,
  Users,
  Target,
  Settings,
  Trash2,
  CheckCircle,
  AlertCircle,
} from "lucide-react"
import { useNotifications } from "@/contexts/NotificationContext"
import { formatDistanceToNow } from "date-fns"
import { es } from "date-fns/locale"
import { useState } from "react"

export default function NotificationsPage() {
  const { notifications, markAsRead, markAllAsRead, removeNotification } = useNotifications()
  const [notificationSettings, setNotificationSettings] = useState({
    hydration: true,
    exercise: true,
    relaxation: true,
    breaks: true,
    appointments: true,
    goals: true,
    social: false,
  })

  const notificationTypes = {
    hydration: { icon: Droplets, label: "Recordatorios de hidratación", color: "text-blue-500" },
    exercise: { icon: Heart, label: "Ejercicios y actividad física", color: "text-red-500" },
    relaxation: { icon: Brain, label: "Ejercicios de relajación", color: "text-purple-500" },
    break: { icon: Clock, label: "Descansos y pausas", color: "text-orange-500" },
    appointment: { icon: Users, label: "Citas y recordatorios médicos", color: "text-green-500" },
    goal: { icon: Target, label: "Seguimiento de objetivos", color: "text-indigo-500" },
    social: { icon: Users, label: "Actividades sociales", color: "text-pink-500" },
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-yellow-500"
      case "low":
        return "bg-green-500"
      default:
        return "bg-gray-500"
    }
  }

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case "high":
        return "Alta"
      case "medium":
        return "Media"
      case "low":
        return "Baja"
      default:
        return "Normal"
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Centro de Notificaciones</h1>
          <p className="text-muted-foreground">Gestiona tus recordatorios y configuraciones de notificaciones</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={markAllAsRead}>
            <CheckCircle className="h-4 w-4 mr-2" />
            Marcar todas como leídas
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Notifications List */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Notificaciones Recientes
              </CardTitle>
              <CardDescription>{notifications.filter((n) => !n.read).length} notificaciones sin leer</CardDescription>
            </CardHeader>
            <CardContent>
              {notifications.length > 0 ? (
                <div className="space-y-3">
                  {notifications.map((notification) => {
                    const typeConfig = notificationTypes[notification.type as keyof typeof notificationTypes]
                    const Icon = typeConfig?.icon || Bell

                    return (
                      <div
                        key={notification.id}
                        className={`p-4 rounded-lg border transition-all ${
                          notification.read ? "bg-muted/30 border-muted" : "bg-background border-primary/20 shadow-sm"
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex items-start gap-3 flex-1">
                            <div className={`p-2 rounded-full bg-muted ${typeConfig?.color}`}>
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-medium">{notification.title}</h4>
                                <div className={`w-2 h-2 rounded-full ${getPriorityColor(notification.priority)}`} />
                                <Badge variant="secondary" className="text-xs">
                                  {getPriorityLabel(notification.priority)}
                                </Badge>
                                {!notification.read && (
                                  <Badge variant="default" className="text-xs">
                                    Nuevo
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                              <p className="text-xs text-muted-foreground">
                                {formatDistanceToNow(new Date(notification.time), {
                                  addSuffix: true,
                                  locale: es,
                                })}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            {!notification.read && (
                              <Button variant="ghost" size="sm" onClick={() => markAsRead(notification.id)}>
                                <CheckCircle className="h-4 w-4" />
                              </Button>
                            )}
                            <Button variant="ghost" size="sm" onClick={() => removeNotification(notification.id)}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        {notification.actionUrl && (
                          <div className="mt-3 pt-3 border-t">
                            <Button variant="outline" size="sm" asChild>
                              <a href={notification.actionUrl}>Ver más</a>
                            </Button>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-medium mb-2">No hay notificaciones</h3>
                  <p className="text-sm text-muted-foreground">Cuando tengas nuevas notificaciones aparecerán aquí</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Settings Panel */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Configuración
              </CardTitle>
              <CardDescription>Personaliza tus notificaciones</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(notificationTypes).map(([key, config]) => {
                const Icon = config.icon
                return (
                  <div key={key} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Icon className={`h-4 w-4 ${config.color}`} />
                      <Label htmlFor={key} className="text-sm">
                        {config.label}
                      </Label>
                    </div>
                    <Switch
                      id={key}
                      checked={notificationSettings[key as keyof typeof notificationSettings]}
                      onCheckedChange={(checked) => setNotificationSettings((prev) => ({ ...prev, [key]: checked }))}
                    />
                  </div>
                )
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Horarios Personalizados</CardTitle>
              <CardDescription>Configura cuándo recibir notificaciones</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="hydration-interval">Intervalo de hidratación (horas)</Label>
                <Input id="hydration-interval" type="number" placeholder="2" min="1" max="8" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="break-interval">Recordatorio de descanso (minutos)</Label>
                <Input id="break-interval" type="number" placeholder="25" min="15" max="120" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="quiet-hours">Horas de silencio</Label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <Input type="time" defaultValue="22:00" />
                  <Input type="time" defaultValue="08:00" />
                </div>
                <p className="text-xs text-muted-foreground mt-1">No recibirás notificaciones en este horario</p>
              </div>
              <Button className="w-full">Guardar Configuración</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Notificaciones Inteligentes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                MenteSana aprende de tus hábitos para enviarte recordatorios más efectivos
              </p>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label htmlFor="smart-timing">Horarios inteligentes</Label>
                  <Switch id="smart-timing" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="mood-based">Basado en estado de ánimo</Label>
                  <Switch id="mood-based" defaultChecked />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="weather-aware">Considerar clima</Label>
                  <Switch id="weather-aware" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

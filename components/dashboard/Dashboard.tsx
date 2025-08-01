"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import {
  Activity,
  Brain,
  Calendar,
  Heart,
  Target,
  TrendingUp,
  Users,
  Award,
  Droplets,
  Moon,
  Smile,
  Bell,
} from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { useNotifications } from "@/contexts/NotificationContext"
import Link from "next/link"
//copiar y pegar
import { createClient } from "@/lib/supabase/client"
import { useEffect, useState } from "react"


export function Dashboard() {
  const { user } = useAuth()
  //copiar y pegar
  const supabase = createClient()
  const { notifications, unreadCount } = useNotifications()

  const todayStats = {
    hydration: 6,
    hydrationGoal: 8,
    meditation: 15,
    meditationGoal: 20,
    mood: 8,
    sleep: 7.5,
    activities: 3,
  }

  const weeklyProgress = {
    mentalHealth: 85,
    physicalWellness: 72,
    socialConnection: 68,
    productivity: 90,
  }

  const upcomingAppointments = [
    {
      id: "1",
      title: "Sesión de Terapia",
      professional: "Dr. María González",
      date: "2024-01-15",
      time: "15:00",
      type: "Terapia Cognitivo-Conductual",
    },
    {
      id: "2",
      title: "Evaluación de Progreso",
      professional: "Lic. Carlos Mendoza",
      date: "2024-01-18",
      time: "10:30",
      type: "Seguimiento",
    },
  ]

  const achievements = [
    {
      id: "1",
      title: "Meditador Constante",
      description: "7 días consecutivos de meditación",
      icon: Brain,
      earned: true,
      date: "2024-01-10",
    },
    {
      id: "2",
      title: "Hidratación Perfecta",
      description: "Cumpliste tu meta de hidratación",
      icon: Droplets,
      earned: true,
      date: "2024-01-12",
    },
    {
      id: "3",
      title: "Bienestar Semanal",
      description: "Completa todas las actividades de la semana",
      icon: Award,
      earned: false,
      progress: 85,
    },
  ]

  const [appointments, setAppointments] = useState<any>([])

  //copiar y pegar
  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {

    // Fetch perfumes stats

    //copiar y pegar 
    try {
      //CONSULTA A LA BASE DE DATOS 
      const { data, error } = await supabase
        .from('appointments')
        .select('*');
      console.log("prueba:", data)
      //PONER LOS DATOS EN LA VARIABLE appointments
      setAppointments(data || []);

    } catch (error) {
      console.error("Error fetching dashboard data:", error)
    }
  }



  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Section */}

      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">¡Hola, {user?.name?.split(" ")[0]}! 👋</h1>
            <p className="text-blue-100 mb-4">
              {user?.role === "professional"
                ? "Bienvenido a tu panel profesional de MenteSana"
                : "Es un nuevo día para cuidar tu bienestar mental"}
            </p>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Calendar className="h-4 w-4" />
                <span>
                  {new Date().toLocaleDateString("es-ES", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </span>
              </div>
              <div className="flex items-center gap-1">
                <Bell className="h-4 w-4" />
                <span>{unreadCount} notificaciones</span>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="bg-white/20 p-4 rounded-lg">
              <Smile className="h-12 w-12 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Hidratación Hoy</CardTitle>
            <Droplets className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {todayStats.hydration}/{todayStats.hydrationGoal}
            </div>
            <p className="text-xs text-muted-foreground">vasos de agua</p>
            <Progress value={(todayStats.hydration / todayStats.hydrationGoal) * 100} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Meditación</CardTitle>
            <Brain className="h-4 w-4 text-purple-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayStats.meditation} min</div>
            <p className="text-xs text-muted-foreground">de {todayStats.meditationGoal} min objetivo</p>
            <Progress value={(todayStats.meditation / todayStats.meditationGoal) * 100} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Estado de Ánimo</CardTitle>
            <Heart className="h-4 w-4 text-red-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayStats.mood}/10</div>
            <p className="text-xs text-muted-foreground">
              {todayStats.mood >= 8
                ? "Excelente"
                : todayStats.mood >= 6
                  ? "Bueno"
                  : todayStats.mood >= 4
                    ? "Regular"
                    : "Necesita atención"}
            </p>
            <div className="flex gap-1 mt-2">
              {[...Array(10)].map((_, i) => (
                <div key={i} className={`h-2 w-2 rounded-full ${i < todayStats.mood ? "bg-red-500" : "bg-gray-200"}`} />
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sueño</CardTitle>
            <Moon className="h-4 w-4 text-indigo-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayStats.sleep}h</div>
            <p className="text-xs text-muted-foreground">anoche</p>
            <Badge variant={todayStats.sleep >= 7 ? "default" : "secondary"} className="mt-2">
              {todayStats.sleep >= 7 ? "Óptimo" : "Mejorable"}
            </Badge>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Progreso Semanal
            </CardTitle>
            <CardDescription>Tu evolución en las diferentes áreas de bienestar</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Salud Mental</span>
                <span>{weeklyProgress.mentalHealth}%</span>
              </div>
              <Progress value={weeklyProgress.mentalHealth} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Bienestar Físico</span>
                <span>{weeklyProgress.physicalWellness}%</span>
              </div>
              <Progress value={weeklyProgress.physicalWellness} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Conexión Social</span>
                <span>{weeklyProgress.socialConnection}%</span>
              </div>
              <Progress value={weeklyProgress.socialConnection} className="h-2" />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Productividad</span>
                <span>{weeklyProgress.productivity}%</span>
              </div>
              <Progress value={weeklyProgress.productivity} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Appointments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Próximas Citas
            </CardTitle>
            <CardDescription>Tus sesiones programadas con profesionales</CardDescription>
          </CardHeader>
          <CardContent>
            {upcomingAppointments.length > 0 ? (
              <div className="space-y-3">

                {/* {JSON.stringify(appointments)} */}

                {appointments.map((appointment: any) => (
                  <div key={appointment.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <h4 className="font-medium">{appointment.title}</h4>
                      <p className="text-sm text-muted-foreground">{appointment.description}</p>
                      {/* <p className="text-xs text-muted-foreground">{appointment.type}</p> */}
                    </div>
                    <div className="text-right">
                      {/* <p className="text-sm font-medium">{appointment.date}</p> */}
                      <p className="text-sm text-muted-foreground">{appointment.duration_minutes}</p>
                    </div>
                  </div>
                ))}

                {/* {upcomingAppointments.map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <h4 className="font-medium">{appointment.title}</h4>
                      <p className="text-sm text-muted-foreground">{appointment.professional}</p>
                      <p className="text-xs text-muted-foreground">{appointment.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{appointment.date}</p>
                      <p className="text-sm text-muted-foreground">{appointment.time}</p>
                    </div>
                  </div>
                ))} */}
                <Button variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="/calendario">Ver todas las citas</Link>
                </Button>
              </div>
            ) : (
              <div className="text-center py-6">
                <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">No tienes citas programadas</p>
                <Button variant="outline" className="mt-2 bg-transparent" asChild>
                  <Link href="/profesionales">Agendar cita</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="h-5 w-5" />
            Logros y Reconocimientos
          </CardTitle>
          <CardDescription>Celebra tus avances en el camino hacia el bienestar</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {achievements.map((achievement) => {
              const Icon = achievement.icon
              return (
                <div
                  key={achievement.id}
                  className={`p-4 rounded-lg border-2 transition-all ${achievement.earned
                    ? "border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950"
                    : "border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-950"
                    }`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className={`p-2 rounded-full ${achievement.earned ? "bg-green-500 text-white" : "bg-gray-300 text-gray-600"
                        }`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <h4 className="font-medium text-sm">{achievement.title}</h4>
                      {achievement.earned && (
                        <p className="text-xs text-green-600">
                          Obtenido el {new Date(achievement.date!).toLocaleDateString("es-ES")}
                        </p>
                      )}
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">{achievement.description}</p>
                  {!achievement.earned && achievement.progress && (
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span>Progreso</span>
                        <span>{achievement.progress}%</span>
                      </div>
                      <Progress value={achievement.progress} className="h-1" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Acciones Rápidas
          </CardTitle>
          <CardDescription>Herramientas para mejorar tu bienestar ahora mismo</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2 bg-transparent" asChild>
              <Link href="/evaluaciones">
                <Brain className="h-6 w-6" />
                <span className="text-sm">Evaluación Rápida</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2 bg-transparent" asChild>
              <Link href="/programas-prevencion">
                <Heart className="h-6 w-6" />
                <span className="text-sm">Ejercicio de Respiración</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2 bg-transparent" asChild>
              <Link href="/entretenimiento">
                <Activity className="h-6 w-6" />
                <span className="text-sm">Contenido Relajante</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col gap-2 bg-transparent" asChild>
              <Link href="/profesionales">
                <Users className="h-6 w-6" />
                <span className="text-sm">Contactar Profesional</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

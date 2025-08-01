"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { LoginForm } from "./LoginForm"
import { RegisterForm } from "./RegisterForm"
import { ForgotPasswordForm } from "./ForgotPasswordForm"
import { Brain, Heart, Shield, Users } from "lucide-react"
import type { UserRole } from "@/contexts/AuthContext"

type AuthMode = "welcome" | "login" | "register" | "forgot-password"

export function AuthScreen() {
  const [mode, setMode] = useState<AuthMode>("welcome")
  const [selectedRole, setSelectedRole] = useState<UserRole>("user")

  if (mode === "welcome") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
        <div className="max-w-4xl w-full">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-primary/10 p-3 rounded-full mr-3">
                <Brain className="h-8 w-8 text-primary" />
              </div>
              <h1 className="text-4xl font-bold text-primary">MenteSana</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Tu compañero integral para el bienestar mental y emocional. Conecta con profesionales, accede a
              herramientas de autocuidado y mejora tu calidad de vida.
            </p>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <Heart className="h-12 w-12 text-red-500 mx-auto mb-2" />
                <CardTitle className="text-lg">Bienestar Personal</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Herramientas de autocuidado, meditación y seguimiento de tu estado emocional
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <Users className="h-12 w-12 text-blue-500 mx-auto mb-2" />
                <CardTitle className="text-lg">Conexión Profesional</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Conecta con psicólogos y terapeutas certificados para recibir apoyo especializado
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader>
                <Shield className="h-12 w-12 text-green-500 mx-auto mb-2" />
                <CardTitle className="text-lg">Privacidad Segura</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Tus datos están protegidos con los más altos estándares de seguridad y privacidad
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Action Cards */}
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <Card className="cursor-pointer hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-primary/20 bg-gradient-to-br from-blue-500 to-purple-600 text-white">
              <CardHeader className="text-center">
                <div className="bg-white/20 p-3 rounded-full w-fit mx-auto mb-3">
                  <Heart className="h-8 w-8" />
                </div>
                <CardTitle className="text-xl">Soy Usuario</CardTitle>
                <CardDescription className="text-blue-100">
                  Busco mejorar mi bienestar mental y emocional
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button
                  variant="secondary"
                  className="w-full bg-white text-blue-600 hover:bg-blue-50"
                  onClick={() => {
                    setSelectedRole("user")
                    setMode("register")
                  }}
                >
                  Comenzar mi bienestar
                </Button>
                <Button
                  variant="ghost"
                  className="w-full mt-2 text-blue-100 hover:text-white hover:bg-white/10"
                  onClick={() => {
                    setSelectedRole("user")
                    setMode("login")
                  }}
                >
                  Ya tengo cuenta
                </Button>
              </CardContent>
            </Card>

            <Card className="cursor-pointer hover:shadow-xl transition-all duration-300 border-2 border-transparent hover:border-primary/20 bg-gradient-to-br from-green-500 to-teal-600 text-white">
              <CardHeader className="text-center">
                <div className="bg-white/20 p-3 rounded-full w-fit mx-auto mb-3">
                  <Users className="h-8 w-8" />
                </div>
                <CardTitle className="text-xl">Soy Profesional</CardTitle>
                <CardDescription className="text-green-100">
                  Psicólogo, terapeuta o profesional de la salud mental
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <Button
                  variant="secondary"
                  className="w-full bg-white text-green-600 hover:bg-green-50"
                  onClick={() => {
                    setSelectedRole("professional")
                    setMode("register")
                  }}
                >
                  Unirme como profesional
                </Button>
                <Button
                  variant="ghost"
                  className="w-full mt-2 text-green-100 hover:text-white hover:bg-white/10"
                  onClick={() => {
                    setSelectedRole("professional")
                    setMode("login")
                  }}
                >
                  Ya tengo cuenta
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Demo credentials */}
          <div className="mt-8 text-center">
            <Card className="max-w-md mx-auto bg-yellow-50 border-yellow-200">
              <CardHeader>
                <CardTitle className="text-sm text-yellow-800">Credenciales de Demo</CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-yellow-700 space-y-1">
                <p>
                  <strong>Usuario:</strong> usuario@mentesana.com
                </p>
                <p>
                  <strong>Profesional:</strong> profesional@mentesana.com
                </p>
                <p>
                  <strong>Contraseña:</strong> 123456
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-green-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {mode === "login" && (
          <LoginForm
            role={selectedRole}
            onBack={() => setMode("welcome")}
            onForgotPassword={() => setMode("forgot-password")}
            onRegister={() => setMode("register")}
          />
        )}
        {mode === "register" && (
          <RegisterForm role={selectedRole} onBack={() => setMode("welcome")} onLogin={() => setMode("login")} />
        )}
        {mode === "forgot-password" && <ForgotPasswordForm onBack={() => setMode("login")} />}
      </div>
    </div>
  )
}

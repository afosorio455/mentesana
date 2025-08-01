"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Brain, Eye, EyeOff, Heart, Users } from "lucide-react"
import { useAuth, type UserRole } from "@/contexts/AuthContext"

interface LoginFormProps {
  role: UserRole
  onBack: () => void
  onForgotPassword: () => void
  onRegister: () => void
}

export function LoginForm({ role, onBack, onForgotPassword, onRegister }: LoginFormProps) {
  const { login, isLoading } = useAuth()
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!formData.email || !formData.password) {
      setError("Por favor completa todos los campos")
      return
    }

    const success = await login(formData.email, formData.password, role)
    if (!success) {
      setError("Credenciales incorrectas. Intenta con las credenciales de demo.")
    }
  }

  const roleConfig = {
    user: {
      title: "Iniciar Sesión - Usuario",
      description: "Accede a tu espacio de bienestar personal",
      icon: Heart,
      gradient: "from-blue-500 to-purple-600",
    },
    professional: {
      title: "Iniciar Sesión - Profesional",
      description: "Accede a tu panel profesional",
      icon: Users,
      gradient: "from-green-500 to-teal-600",
    },
  }

  const config = roleConfig[role]
  const Icon = config.icon

  return (
    <Card className="w-full shadow-xl border-0 bg-white/90 backdrop-blur-sm">
      <CardHeader className="text-center">
        <Button variant="ghost" size="sm" onClick={onBack} className="absolute left-4 top-4">
          <ArrowLeft className="h-4 w-4" />
        </Button>

        <div className="flex items-center justify-center mb-4">
          <div className="bg-primary/10 p-2 rounded-full mr-2">
            <Brain className="h-6 w-6 text-primary" />
          </div>
          <span className="text-2xl font-bold text-primary">MenteSana</span>
        </div>

        <div className={`bg-gradient-to-r ${config.gradient} p-4 rounded-lg text-white mb-4`}>
          <Icon className="h-8 w-8 mx-auto mb-2" />
          <CardTitle className="text-white">{config.title}</CardTitle>
          <CardDescription className="text-white/80">{config.description}</CardDescription>
        </div>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Correo electrónico</Label>
            <Input
              id="email"
              type="email"
              placeholder="tu@email.com"
              value={formData.email}
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Contraseña</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Tu contraseña"
                value={formData.password}
                onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
                required
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </Button>
            </div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Iniciando sesión..." : "Iniciar Sesión"}
          </Button>

          <div className="text-center space-y-2">
            <Button type="button" variant="link" onClick={onForgotPassword} className="text-sm">
              ¿Olvidaste tu contraseña?
            </Button>

            <div className="text-sm text-muted-foreground">
              ¿No tienes cuenta?{" "}
              <Button type="button" variant="link" onClick={onRegister} className="p-0 h-auto font-semibold">
                Regístrate aquí
              </Button>
            </div>
          </div>
        </form>

        {/* Demo credentials reminder */}
        <div className="mt-6 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
          <p className="text-xs text-yellow-800 text-center">
            <strong>Demo:</strong> {role === "user" ? "usuario@mentesana.com" : "profesional@mentesana.com"} / 123456
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

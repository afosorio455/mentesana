"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Brain, Eye, EyeOff, Heart, Users } from "lucide-react"
import { useAuth, type UserRole } from "@/contexts/AuthContext"

interface RegisterFormProps {
  role: UserRole
  onBack: () => void
  onLogin: () => void
}

export function RegisterForm({ role, onBack, onLogin }: RegisterFormProps) {
  const { register, isLoading } = useAuth()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    age: "",
    location: "",
    specialization: "",
    license: "",
    bio: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!formData.name || !formData.email || !formData.password) {
      setError("Por favor completa todos los campos obligatorios")
      return
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Las contraseñas no coinciden")
      return
    }

    if (formData.password.length < 6) {
      setError("La contraseña debe tener al menos 6 caracteres")
      return
    }

    if (role === "professional" && (!formData.specialization || !formData.license)) {
      setError("Los profesionales deben completar especialización y número de licencia")
      return
    }

    const userData = {
      name: formData.name,
      email: formData.email,
      password: formData.password,
      role,
      profile: {
        ...(role === "user" && {
          age: formData.age ? Number.parseInt(formData.age) : undefined,
          location: formData.location,
          bio: formData.bio,
        }),
        ...(role === "professional" && {
          specialization: formData.specialization,
          license: formData.license,
          location: formData.location,
          bio: formData.bio,
        }),
      },
    }

    const success = await register(userData)
    if (!success) {
      setError("Error al crear la cuenta. Intenta nuevamente.")
    }
  }

  const roleConfig = {
    user: {
      title: "Crear Cuenta - Usuario",
      description: "Únete a nuestra comunidad de bienestar",
      icon: Heart,
      gradient: "from-blue-500 to-purple-600",
    },
    professional: {
      title: "Crear Cuenta - Profesional",
      description: "Únete como profesional de la salud mental",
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nombre completo *</Label>
              <Input
                id="name"
                placeholder="Tu nombre completo"
                value={formData.name}
                onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Correo electrónico *</Label>
              <Input
                id="email"
                type="email"
                placeholder="tu@email.com"
                value={formData.email}
                onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="password">Contraseña *</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Mínimo 6 caracteres"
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

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirmar contraseña *</Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Repite tu contraseña"
                value={formData.confirmPassword}
                onChange={(e) => setFormData((prev) => ({ ...prev, confirmPassword: e.target.value }))}
                required
              />
            </div>
          </div>

          {role === "user" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="age">Edad</Label>
                <Input
                  id="age"
                  type="number"
                  placeholder="Tu edad"
                  value={formData.age}
                  onChange={(e) => setFormData((prev) => ({ ...prev, age: e.target.value }))}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="location">Ubicación</Label>
                <Input
                  id="location"
                  placeholder="Ciudad, País"
                  value={formData.location}
                  onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
                />
              </div>
            </div>
          )}

          {role === "professional" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="specialization">Especialización *</Label>
                <Input
                  id="specialization"
                  placeholder="Ej: Psicología Clínica"
                  value={formData.specialization}
                  onChange={(e) => setFormData((prev) => ({ ...prev, specialization: e.target.value }))}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="license">Número de licencia *</Label>
                <Input
                  id="license"
                  placeholder="Ej: COL-12345"
                  value={formData.license}
                  onChange={(e) => setFormData((prev) => ({ ...prev, license: e.target.value }))}
                  required
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="location">Ubicación</Label>
            <Input
              id="location"
              placeholder="Ciudad, País"
              value={formData.location}
              onChange={(e) => setFormData((prev) => ({ ...prev, location: e.target.value }))}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">{role === "user" ? "Cuéntanos sobre ti" : "Descripción profesional"}</Label>
            <Textarea
              id="bio"
              placeholder={
                role === "user"
                  ? "Comparte tus objetivos de bienestar..."
                  : "Describe tu experiencia y enfoque terapéutico..."
              }
              value={formData.bio}
              onChange={(e) => setFormData((prev) => ({ ...prev, bio: e.target.value }))}
              rows={3}
            />
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Creando cuenta..." : "Crear Cuenta"}
          </Button>

          <div className="text-center">
            <div className="text-sm text-muted-foreground">
              ¿Ya tienes cuenta?{" "}
              <Button type="button" variant="link" onClick={onLogin} className="p-0 h-auto font-semibold">
                Inicia sesión aquí
              </Button>
            </div>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}

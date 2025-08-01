"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Brain, CheckCircle, Mail } from "lucide-react"

interface ForgotPasswordFormProps {
  onBack: () => void
}

export function ForgotPasswordForm({ onBack }: ForgotPasswordFormProps) {
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!email) {
      setError("Por favor ingresa tu correo electrónico")
      return
    }

    setIsLoading(true)

    // Simular envío de email
    await new Promise((resolve) => setTimeout(resolve, 2000))

    setIsLoading(false)
    setIsSuccess(true)
  }

  if (isSuccess) {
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

          <div className="bg-green-50 p-6 rounded-lg">
            <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <CardTitle className="text-green-800">¡Email enviado!</CardTitle>
            <CardDescription className="text-green-600 mt-2">
              Hemos enviado las instrucciones para restablecer tu contraseña a <strong>{email}</strong>
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="text-center space-y-4">
          <div className="text-sm text-muted-foreground">
            <p>Revisa tu bandeja de entrada y sigue las instrucciones.</p>
            <p>Si no recibes el email en unos minutos, revisa tu carpeta de spam.</p>
          </div>

          <Button onClick={onBack} className="w-full">
            Volver al inicio de sesión
          </Button>
        </CardContent>
      </Card>
    )
  }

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

        <div className="bg-blue-50 p-4 rounded-lg">
          <Mail className="h-8 w-8 text-blue-500 mx-auto mb-2" />
          <CardTitle className="text-blue-800">Recuperar Contraseña</CardTitle>
          <CardDescription className="text-blue-600">
            Ingresa tu correo electrónico y te enviaremos instrucciones para restablecer tu contraseña
          </CardDescription>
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? "Enviando..." : "Enviar instrucciones"}
          </Button>

          <div className="text-center">
            <Button type="button" variant="link" onClick={onBack} className="text-sm">
              Volver al inicio de sesión
            </Button>
          </div>
        </form>

        <div className="mt-6 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
          <p className="text-xs text-yellow-800 text-center">
            <strong>Nota:</strong> Esta es una simulación. En la versión real se enviaría un email real.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import {
  Brain,
  ClipboardList,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  BarChart3,
  Calendar,
  Download,
  Share,
} from "lucide-react"
import { useAuth } from "@/contexts/AuthContext"
import { Clock } from "lucide-react" // Import Clock component

interface Question {
  id: string
  text: string
  options: { value: string; label: string; score: number }[]
}

interface Assessment {
  id: string
  title: string
  description: string
  type: "phq9" | "gad7" | "wellness" | "stress"
  questions: Question[]
  interpretation: {
    ranges: { min: number; max: number; level: string; description: string; color: string }[]
  }
}

const assessments: Assessment[] = [
  {
    id: "phq9",
    title: "Evaluación de Depresión (PHQ-9)",
    description: "Cuestionario de salud del paciente para detectar síntomas depresivos",
    type: "phq9",
    questions: [
      {
        id: "1",
        text: "Poco interés o placer en hacer cosas",
        options: [
          { value: "0", label: "Para nada", score: 0 },
          { value: "1", label: "Varios días", score: 1 },
          { value: "2", label: "Más de la mitad de los días", score: 2 },
          { value: "3", label: "Casi todos los días", score: 3 },
        ],
      },
      {
        id: "2",
        text: "Se ha sentido decaído, deprimido o sin esperanza",
        options: [
          { value: "0", label: "Para nada", score: 0 },
          { value: "1", label: "Varios días", score: 1 },
          { value: "2", label: "Más de la mitad de los días", score: 2 },
          { value: "3", label: "Casi todos los días", score: 3 },
        ],
      },
      {
        id: "3",
        text: "Dificultad para quedarse o permanecer dormido, o dormir demasiado",
        options: [
          { value: "0", label: "Para nada", score: 0 },
          { value: "1", label: "Varios días", score: 1 },
          { value: "2", label: "Más de la mitad de los días", score: 2 },
          { value: "3", label: "Casi todos los días", score: 3 },
        ],
      },
      {
        id: "4",
        text: "Se ha sentido cansado o con poca energía",
        options: [
          { value: "0", label: "Para nada", score: 0 },
          { value: "1", label: "Varios días", score: 1 },
          { value: "2", label: "Más de la mitad de los días", score: 2 },
          { value: "3", label: "Casi todos los días", score: 3 },
        ],
      },
      {
        id: "5",
        text: "Falta de apetito o comer en exceso",
        options: [
          { value: "0", label: "Para nada", score: 0 },
          { value: "1", label: "Varios días", score: 1 },
          { value: "2", label: "Más de la mitad de los días", score: 2 },
          { value: "3", label: "Casi todos los días", score: 3 },
        ],
      },
    ],
    interpretation: {
      ranges: [
        { min: 0, max: 4, level: "Mínimo", description: "Síntomas mínimos de depresión", color: "text-green-600" },
        { min: 5, max: 9, level: "Leve", description: "Síntomas leves de depresión", color: "text-yellow-600" },
        {
          min: 10,
          max: 14,
          level: "Moderado",
          description: "Síntomas moderados de depresión",
          color: "text-orange-600",
        },
        { min: 15, max: 27, level: "Severo", description: "Síntomas severos de depresión", color: "text-red-600" },
      ],
    },
  },
  {
    id: "gad7",
    title: "Evaluación de Ansiedad (GAD-7)",
    description: "Escala de ansiedad generalizada para detectar síntomas de ansiedad",
    type: "gad7",
    questions: [
      {
        id: "1",
        text: "Sentirse nervioso, ansioso o muy alterado",
        options: [
          { value: "0", label: "Para nada", score: 0 },
          { value: "1", label: "Varios días", score: 1 },
          { value: "2", label: "Más de la mitad de los días", score: 2 },
          { value: "3", label: "Casi todos los días", score: 3 },
        ],
      },
      {
        id: "2",
        text: "No ser capaz de parar o controlar las preocupaciones",
        options: [
          { value: "0", label: "Para nada", score: 0 },
          { value: "1", label: "Varios días", score: 1 },
          { value: "2", label: "Más de la mitad de los días", score: 2 },
          { value: "3", label: "Casi todos los días", score: 3 },
        ],
      },
      {
        id: "3",
        text: "Preocuparse demasiado por diferentes cosas",
        options: [
          { value: "0", label: "Para nada", score: 0 },
          { value: "1", label: "Varios días", score: 1 },
          { value: "2", label: "Más de la mitad de los días", score: 2 },
          { value: "3", label: "Casi todos los días", score: 3 },
        ],
      },
      {
        id: "4",
        text: "Dificultad para relajarse",
        options: [
          { value: "0", label: "Para nada", score: 0 },
          { value: "1", label: "Varios días", score: 1 },
          { value: "2", label: "Más de la mitad de los días", score: 2 },
          { value: "3", label: "Casi todos los días", score: 3 },
        ],
      },
    ],
    interpretation: {
      ranges: [
        { min: 0, max: 4, level: "Mínimo", description: "Síntomas mínimos de ansiedad", color: "text-green-600" },
        { min: 5, max: 9, level: "Leve", description: "Síntomas leves de ansiedad", color: "text-yellow-600" },
        {
          min: 10,
          max: 14,
          level: "Moderado",
          description: "Síntomas moderados de ansiedad",
          color: "text-orange-600",
        },
        { min: 15, max: 21, level: "Severo", description: "Síntomas severos de ansiedad", color: "text-red-600" },
      ],
    },
  },
]

export default function EvaluationsPage() {
  const { user } = useAuth()
  const [selectedAssessment, setSelectedAssessment] = useState<Assessment | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [isCompleted, setIsCompleted] = useState(false)
  const [results, setResults] = useState<any>(null)

  const handleStartAssessment = (assessment: Assessment) => {
    setSelectedAssessment(assessment)
    setCurrentQuestion(0)
    setAnswers({})
    setIsCompleted(false)
    setResults(null)
  }

  const handleAnswer = (questionId: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }))
  }

  const handleNext = () => {
    if (selectedAssessment && currentQuestion < selectedAssessment.questions.length - 1) {
      setCurrentQuestion((prev) => prev + 1)
    } else {
      completeAssessment()
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion((prev) => prev - 1)
    }
  }

  const completeAssessment = () => {
    if (!selectedAssessment) return

    const totalScore = selectedAssessment.questions.reduce((sum, question) => {
      const answer = answers[question.id]
      const option = question.options.find((opt) => opt.value === answer)
      return sum + (option?.score || 0)
    }, 0)

    const interpretation = selectedAssessment.interpretation.ranges.find(
      (range) => totalScore >= range.min && totalScore <= range.max,
    )

    setResults({
      score: totalScore,
      maxScore: selectedAssessment.questions.length * 3,
      interpretation,
      completedAt: new Date().toISOString(),
    })
    setIsCompleted(true)
  }

  const resetAssessment = () => {
    setSelectedAssessment(null)
    setCurrentQuestion(0)
    setAnswers({})
    setIsCompleted(false)
    setResults(null)
  }

  // Mock historical data
  const historicalResults = [
    {
      id: "1",
      assessmentTitle: "Evaluación de Depresión (PHQ-9)",
      score: 6,
      level: "Leve",
      date: "2024-01-10",
      color: "text-yellow-600",
    },
    {
      id: "2",
      assessmentTitle: "Evaluación de Ansiedad (GAD-7)",
      score: 4,
      level: "Mínimo",
      date: "2024-01-08",
      color: "text-green-600",
    },
    {
      id: "3",
      assessmentTitle: "Evaluación de Depresión (PHQ-9)",
      score: 8,
      level: "Leve",
      date: "2024-01-01",
      color: "text-yellow-600",
    },
  ]

  if (selectedAssessment && !isCompleted) {
    const question = selectedAssessment.questions[currentQuestion]
    const progress = ((currentQuestion + 1) / selectedAssessment.questions.length) * 100

    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>{selectedAssessment.title}</CardTitle>
                <CardDescription>
                  Pregunta {currentQuestion + 1} de {selectedAssessment.questions.length}
                </CardDescription>
              </div>
              <Button variant="outline" onClick={resetAssessment}>
                Cancelar
              </Button>
            </div>
            <Progress value={progress} className="mt-4" />
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-4">{question.text}</h3>
              <RadioGroup
                value={answers[question.id] || ""}
                onValueChange={(value) => handleAnswer(question.id, value)}
              >
                {question.options.map((option) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <RadioGroupItem value={option.value} id={option.value} />
                    <Label htmlFor={option.value} className="flex-1 cursor-pointer">
                      {option.label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>

            <div className="flex justify-between">
              <Button variant="outline" onClick={handlePrevious} disabled={currentQuestion === 0}>
                Anterior
              </Button>
              <Button onClick={handleNext} disabled={!answers[question.id]}>
                {currentQuestion === selectedAssessment.questions.length - 1 ? "Finalizar" : "Siguiente"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (isCompleted && results) {
    return (
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
        <Card>
          <CardHeader className="text-center">
            <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <CardTitle>Evaluación Completada</CardTitle>
            <CardDescription>{selectedAssessment?.title}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">
                {results.score}/{results.maxScore}
              </div>
              <Badge variant="secondary" className={`text-lg ${results.interpretation?.color}`}>
                {results.interpretation?.level}
              </Badge>
              <p className="text-muted-foreground mt-2">{results.interpretation?.description}</p>
            </div>

            <div className="bg-muted/50 p-4 rounded-lg">
              <h4 className="font-medium mb-2">Recomendaciones:</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                {results.interpretation?.level === "Mínimo" && (
                  <>
                    <li>• Continúa con tus hábitos saludables actuales</li>
                    <li>• Mantén una rutina de ejercicio regular</li>
                    <li>• Practica técnicas de relajación preventivas</li>
                  </>
                )}
                {results.interpretation?.level === "Leve" && (
                  <>
                    <li>• Considera hablar con un profesional de la salud mental</li>
                    <li>• Implementa técnicas de manejo del estrés</li>
                    <li>• Mantén conexiones sociales saludables</li>
                  </>
                )}
                {(results.interpretation?.level === "Moderado" || results.interpretation?.level === "Severo") && (
                  <>
                    <li>• Se recomienda consultar con un profesional de inmediato</li>
                    <li>• Considera terapia psicológica o psiquiátrica</li>
                    <li>• No dudes en buscar apoyo de familiares y amigos</li>
                  </>
                )}
              </ul>
            </div>

            <div className="flex gap-2">
              <Button onClick={resetAssessment} className="flex-1">
                Realizar otra evaluación
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Descargar reporte
              </Button>
              <Button variant="outline">
                <Share className="h-4 w-4 mr-2" />
                Compartir
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Evaluaciones y Diagnósticos</h1>
        <p className="text-muted-foreground">Herramientas de autoevaluación para monitorear tu bienestar mental</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Available Assessments */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ClipboardList className="h-5 w-5" />
                Evaluaciones Disponibles
              </CardTitle>
              <CardDescription>Selecciona una evaluación para comenzar</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {assessments.map((assessment) => (
                  <div
                    key={assessment.id}
                    className="p-4 border rounded-lg hover:shadow-md transition-all cursor-pointer"
                    onClick={() => handleStartAssessment(assessment)}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-medium">{assessment.title}</h3>
                      <Badge variant="outline">{assessment.questions.length} preguntas</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{assessment.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="h-4 w-4" />
                        <span>~{Math.ceil(assessment.questions.length * 0.5)} min</span>
                      </div>
                      <Button size="sm">Comenzar evaluación</Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Professional Dashboard (if user is professional) */}
          {user?.role === "professional" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Panel Profesional
                </CardTitle>
                <CardDescription>Herramientas para profesionales de la salud mental</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2 bg-transparent">
                    <Brain className="h-6 w-6" />
                    <span>Evaluaciones de Pacientes</span>
                    <span className="text-xs text-muted-foreground">Ver resultados de evaluaciones</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2 bg-transparent">
                    <TrendingUp className="h-6 w-6" />
                    <span>Análisis de Tendencias</span>
                    <span className="text-xs text-muted-foreground">Patrones y evolución</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2 bg-transparent">
                    <Calendar className="h-6 w-6" />
                    <span>Programar Evaluaciones</span>
                    <span className="text-xs text-muted-foreground">Asignar tests a pacientes</span>
                  </Button>
                  <Button variant="outline" className="h-auto p-4 flex flex-col gap-2 bg-transparent">
                    <Download className="h-6 w-6" />
                    <span>Reportes Clínicos</span>
                    <span className="text-xs text-muted-foreground">Generar informes detallados</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Historical Results */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Historial de Resultados
              </CardTitle>
            </CardHeader>
            <CardContent>
              {historicalResults.length > 0 ? (
                <div className="space-y-3">
                  {historicalResults.map((result) => (
                    <div key={result.id} className="p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center justify-between mb-1">
                        <Badge variant="secondary" className={result.color}>
                          {result.level}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {new Date(result.date).toLocaleDateString("es-ES")}
                        </span>
                      </div>
                      <h4 className="font-medium text-sm mb-1">{result.assessmentTitle}</h4>
                      <p className="text-sm text-muted-foreground">Puntuación: {result.score}</p>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="w-full bg-transparent">
                    Ver historial completo
                  </Button>
                </div>
              ) : (
                <div className="text-center py-4">
                  <ClipboardList className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No hay evaluaciones previas</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Quick Tips */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Consejos Importantes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="p-3 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <p className="text-blue-800 dark:text-blue-200">
                  <strong>Honestidad:</strong> Responde con sinceridad para obtener resultados precisos.
                </p>
              </div>
              <div className="p-3 bg-yellow-50 dark:bg-yellow-950 rounded-lg">
                <p className="text-yellow-800 dark:text-yellow-200">
                  <strong>No es diagnóstico:</strong> Estas evaluaciones son herramientas de screening, no reemplazan la
                  consulta profesional.
                </p>
              </div>
              <div className="p-3 bg-green-50 dark:bg-green-950 rounded-lg">
                <p className="text-green-800 dark:text-green-200">
                  <strong>Seguimiento:</strong> Realiza evaluaciones periódicas para monitorear tu progreso.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950">
            <CardHeader>
              <CardTitle className="text-red-800 dark:text-red-200 flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                ¿Necesitas ayuda inmediata?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-red-700 dark:text-red-300 mb-3">
                Si estás experimentando pensamientos de autolesión o suicidio, busca ayuda inmediatamente.
              </p>
              <div className="space-y-2">
                <Button variant="destructive" size="sm" className="w-full">
                  Línea de Crisis: 024
                </Button>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Chat de emergencia
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

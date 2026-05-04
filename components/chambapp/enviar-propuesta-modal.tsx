"use client"

import { useState } from "react"
import { 
  X, 
  DollarSign, 
  Calendar, 
  Send,
  Shield,
  CheckCircle2,
  Star
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"

interface Chamba {
  id: string
  titulo: string
  descripcion: string
  categoria: string
  presupuesto: number
  fechaPublicacion: string
  cliente: {
    nombre: string
    calificacion: number
    verificado: boolean
    ubicacion: string
  }
  habilidadesRequeridas: string[]
  propuestas: number
}

interface EnviarPropuestaModalProps {
  open: boolean
  onClose: () => void
  chamba: Chamba | null
}

export function EnviarPropuestaModal({ open, onClose, chamba }: EnviarPropuestaModalProps) {
  const [precio, setPrecio] = useState("")
  const [diasEntrega, setDiasEntrega] = useState("")
  const [mensaje, setMensaje] = useState("")
  const [enviando, setEnviando] = useState(false)
  const [enviado, setEnviado] = useState(false)

  if (!open || !chamba) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setEnviando(true)
    
    // Simular envío
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setEnviando(false)
    setEnviado(true)
    
    // Cerrar después de mostrar éxito
    setTimeout(() => {
      setEnviado(false)
      setPrecio("")
      setDiasEntrega("")
      setMensaje("")
      onClose()
    }, 2000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-card rounded-3xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        {enviado ? (
          // Success State
          <div className="p-12 text-center">
            <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              ¡Propuesta Enviada!
            </h2>
            <p className="text-muted-foreground">
              Tu propuesta ha sido enviada exitosamente. El cliente la revisará pronto.
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-xl font-bold text-foreground">Enviar Propuesta</h2>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onClose}
                className="rounded-xl"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Chamba Info */}
            <div className="p-6 bg-muted/50 border-b border-border">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <Badge variant="secondary">{chamba.categoria}</Badge>
                <Badge variant="outline" className="bg-accent text-accent-foreground border-accent">
                  <Shield className="w-3 h-3 mr-1" />
                  Pago Protegido
                </Badge>
              </div>
              <h3 className="font-semibold text-foreground mb-2">{chamba.titulo}</h3>
              <div className="flex items-center gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="text-primary font-semibold text-xs">
                      {chamba.cliente.nombre.charAt(0)}
                    </span>
                  </div>
                  <span className="text-foreground">{chamba.cliente.nombre}</span>
                  {chamba.cliente.verificado && (
                    <CheckCircle2 className="w-4 h-4 text-accent" />
                  )}
                </div>
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Star className="w-3 h-3 fill-primary text-primary" />
                  {chamba.cliente.calificacion}
                </span>
              </div>
              <div className="mt-3 text-sm text-muted-foreground">
                Presupuesto del cliente: <span className="font-semibold text-foreground">${chamba.presupuesto.toLocaleString()} COP</span>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Price */}
              <div className="space-y-2">
                <Label htmlFor="precio" className="text-foreground font-medium">
                  Tu Precio (COP)
                </Label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="precio"
                    type="number"
                    placeholder="0"
                    value={precio}
                    onChange={(e) => setPrecio(e.target.value)}
                    className="pl-12 rounded-2xl text-lg"
                    required
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Establece un precio competitivo basado en tu experiencia
                </p>
              </div>

              {/* Delivery Time */}
              <div className="space-y-2">
                <Label htmlFor="dias" className="text-foreground font-medium">
                  Tiempo de Entrega (días)
                </Label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="dias"
                    type="number"
                    placeholder="0"
                    value={diasEntrega}
                    onChange={(e) => setDiasEntrega(e.target.value)}
                    className="pl-12 rounded-2xl text-lg"
                    required
                    min="1"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Indica cuántos días necesitas para completar el trabajo
                </p>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <Label htmlFor="mensaje" className="text-foreground font-medium">
                  Mensaje para el Cliente
                </Label>
                <Textarea
                  id="mensaje"
                  placeholder="Describe tu experiencia relevante, cómo abordarías el proyecto y por qué eres la mejor opción..."
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  className="rounded-2xl min-h-32 resize-none"
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Un buen mensaje aumenta tus posibilidades de ser seleccionado
                </p>
              </div>

              {/* Submit */}
              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={onClose}
                  className="flex-1 rounded-3xl"
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  disabled={enviando}
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 rounded-3xl"
                >
                  {enviando ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Enviando...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      Enviar Propuesta
                    </span>
                  )}
                </Button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  )
}

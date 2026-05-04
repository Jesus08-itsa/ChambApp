"use client"

import { 
  X, 
  Shield, 
  CheckCircle2, 
  Star,
  Clock,
  MessageSquare
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface Pedido {
  id: string
  titulo: string
  categoria: string
  presupuesto: number
  estado: "abierto" | "en_progreso" | "completado"
  fechaCreacion: string
  propuestas: number
  proveedor?: {
    nombre: string
    calificacion: number
    verificado: boolean
  }
}

interface ProposalDetailModalProps {
  open: boolean
  onClose: () => void
  pedido: Pedido | null
}

const mockPropuestas = [
  {
    id: "1",
    proveedor: {
      nombre: "Carlos Mendoza",
      calificacion: 4.9,
      verificado: true,
      completados: 47,
    },
    precio: 4500,
    diasEntrega: 14,
    mensaje: "Tengo más de 5 años de experiencia en desarrollo móvil con React Native. He completado proyectos similares y puedo comenzar de inmediato.",
  },
  {
    id: "2",
    proveedor: {
      nombre: "María López",
      calificacion: 4.7,
      verificado: true,
      completados: 32,
    },
    precio: 5200,
    diasEntrega: 10,
    mensaje: "Desarrolladora senior con experiencia en fintech. Puedo entregar el proyecto en menos tiempo con calidad garantizada.",
  },
  {
    id: "3",
    proveedor: {
      nombre: "Jorge Ramírez",
      calificacion: 4.5,
      verificado: false,
      completados: 18,
    },
    precio: 3800,
    diasEntrega: 21,
    mensaje: "Puedo ayudarte con tu proyecto. Tengo experiencia en React Native y estoy disponible para comenzar esta semana.",
  },
]

export function ProposalDetailModal({ open, onClose, pedido }: ProposalDetailModalProps) {
  if (!open || !pedido) return null

  const getEstadoConfig = (estado: Pedido["estado"]) => {
    switch (estado) {
      case "abierto":
        return {
          label: "Abierto",
          className: "bg-primary/10 text-primary border-primary/20",
        }
      case "en_progreso":
        return {
          label: "En Progreso",
          className: "bg-amber-500/10 text-amber-600 border-amber-500/20",
        }
      case "completado":
        return {
          label: "Completado",
          className: "bg-accent/10 text-accent border-accent/20",
        }
    }
  }

  const estadoConfig = getEstadoConfig(pedido.estado)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-foreground/50 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-card rounded-3xl shadow-2xl w-full max-w-3xl mx-4 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-bold text-foreground">Detalles del Pedido</h2>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onClose}
            className="rounded-xl"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Pedido Info */}
        <div className="p-6 bg-muted/50 border-b border-border">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge variant="outline" className={estadoConfig.className}>
              {estadoConfig.label}
            </Badge>
            <Badge variant="outline" className="bg-accent text-accent-foreground border-accent">
              <Shield className="w-3 h-3 mr-1" />
              Pago Protegido
            </Badge>
            <Badge variant="secondary">{pedido.categoria}</Badge>
          </div>
          <h3 className="text-lg font-semibold text-foreground mb-2">{pedido.titulo}</h3>
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span>Presupuesto: <span className="font-semibold text-foreground">${pedido.presupuesto.toLocaleString()} MXN</span></span>
            <span>{pedido.fechaCreacion}</span>
          </div>
        </div>

        {/* Propuestas */}
        <div className="p-6">
          <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            Propuestas Recibidas ({pedido.propuestas})
          </h4>

          {pedido.estado === "abierto" ? (
            <div className="space-y-4">
              {mockPropuestas.map((propuesta) => (
                <div
                  key={propuesta.id}
                  className="border border-border rounded-2xl p-4 hover:border-primary/50 transition-all"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex-1">
                      {/* Provider Info */}
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                          <span className="text-primary font-semibold">
                            {propuesta.proveedor.nombre.charAt(0)}
                          </span>
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-foreground">
                              {propuesta.proveedor.nombre}
                            </span>
                            {propuesta.proveedor.verificado && (
                              <Badge variant="outline" className="text-xs py-0 px-1.5 bg-accent/10 text-accent border-accent/20">
                                <CheckCircle2 className="w-3 h-3 mr-0.5" />
                                Verificado
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-3 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Star className="w-3 h-3 fill-primary text-primary" />
                              {propuesta.proveedor.calificacion}
                            </span>
                            <span>{propuesta.proveedor.completados} trabajos</span>
                          </div>
                        </div>
                      </div>

                      {/* Message */}
                      <p className="text-sm text-muted-foreground mb-3">
                        {propuesta.mensaje}
                      </p>

                      {/* Stats */}
                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <span className="flex items-center gap-1 text-foreground font-medium">
                          <span className="text-muted-foreground">Precio:</span>
                          ${propuesta.precio.toLocaleString()} MXN
                        </span>
                        <span className="flex items-center gap-1 text-foreground">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          {propuesta.diasEntrega} días
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex sm:flex-col gap-2">
                      <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-2xl flex-1 sm:flex-none">
                        Aceptar
                      </Button>
                      <Button variant="outline" className="rounded-2xl flex-1 sm:flex-none">
                        Mensaje
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : pedido.proveedor ? (
            <div className="border border-border rounded-2xl p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
                  <span className="text-primary font-semibold text-lg">
                    {pedido.proveedor.nombre.charAt(0)}
                  </span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">
                      {pedido.proveedor.nombre}
                    </span>
                    {pedido.proveedor.verificado && (
                      <Badge variant="outline" className="bg-accent/10 text-accent border-accent/20">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Identidad Verificada
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Star className="w-4 h-4 fill-primary text-primary" />
                    {pedido.proveedor.calificacion} de calificación
                  </div>
                </div>
              </div>
              <div className="flex gap-2 mt-4">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-2xl">
                  Enviar Mensaje
                </Button>
                {pedido.estado === "en_progreso" && (
                  <Button variant="outline" className="rounded-2xl text-accent border-accent hover:bg-accent/10">
                    Marcar Completado
                  </Button>
                )}
              </div>
            </div>
          ) : null}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border">
          <Button
            variant="outline"
            onClick={onClose}
            className="w-full rounded-3xl"
          >
            Cerrar
          </Button>
        </div>
      </div>
    </div>
  )
}

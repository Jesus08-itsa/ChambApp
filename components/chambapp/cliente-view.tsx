"use client"

import { useState } from "react"
import {
  Plus,
  Shield,
  Clock,
  CheckCircle2,
  MessageSquare,
  Star,
  ChevronRight,
  FileText
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { NuevaChambaModal } from "./nueva-chamba-modal"
import { ProposalDetailModal } from "./proposal-detail-modal"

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

export function ClienteView() {
  const [showNuevaChambaModal, setShowNuevaChambaModal] = useState(false)
  const [selectedPedido, setSelectedPedido] = useState<Pedido | null>(null)

  const pedidos: Pedido[] = [
    {
      id: "1",
      titulo: "Desarrollo de aplicacióncita ejejeje móvil en React Native",
      categoria: "Programación",
      presupuesto: 15000000,
      estado: "en_progreso",
      fechaCreacion: "Hace 3 días",
      propuestas: 8,
      proveedor: {
        nombre: "Carlos Mendoza",
        calificacion: 4.9,
        verificado: true,
      },
    },
    {
      id: "2",
      titulo: "Diseño de logo e identidad corporativa",
      categoria: "Diseño",
      presupuesto: 2500000,
      estado: "abierto",
      fechaCreacion: "Hace 1 día",
      propuestas: 12,
    },
    {
      id: "3",
      titulo: "Redacción de tesis sobre inteligencia artificial",
      categoria: "Redacción",
      presupuesto: 4000000,
      estado: "completado",
      fechaCreacion: "Hace 2 semanas",
      propuestas: 5,
      proveedor: {
        nombre: "Ana Martínez",
        calificacion: 5.0,
        verificado: true,
      },
    },
    {
      id: "4",
      titulo: "Clases particulares de cálculo diferencial",
      categoria: "Tutorías",
      presupuesto: 150000,
      estado: "abierto",
      fechaCreacion: "Hace 5 horas",
      propuestas: 3,
    },
  ]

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

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-foreground">Mis Pedidos</h1>
          <p className="text-muted-foreground mt-1">
            Gestiona todas tus chambas en un solo lugar
          </p>
        </div>
        <Button
          onClick={() => setShowNuevaChambaModal(true)}
          className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-3xl px-6"
        >
          <Plus className="w-4 h-4 mr-2" />
          Nueva Chamba
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-card border border-border rounded-3xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-2xl flex items-center justify-center">
              <FileText className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{pedidos.length}</p>
              <p className="text-sm text-muted-foreground">Total</p>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border rounded-3xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary/10 rounded-2xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {pedidos.filter(p => p.estado === "abierto").length}
              </p>
              <p className="text-sm text-muted-foreground">Abiertos</p>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border rounded-3xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-500/10 rounded-2xl flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {pedidos.filter(p => p.estado === "en_progreso").length}
              </p>
              <p className="text-sm text-muted-foreground">En Progreso</p>
            </div>
          </div>
        </div>
        <div className="bg-card border border-border rounded-3xl p-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-accent/10 rounded-2xl flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-accent" />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">
                {pedidos.filter(p => p.estado === "completado").length}
              </p>
              <p className="text-sm text-muted-foreground">Completados</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pedidos List */}
      <div className="space-y-4">
        {pedidos.map((pedido) => {
          const estadoConfig = getEstadoConfig(pedido.estado)
          return (
            <div
              key={pedido.id}
              className="bg-card border border-border rounded-3xl p-6 hover:border-primary/50 transition-all cursor-pointer"
              onClick={() => setSelectedPedido(pedido)}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <Badge variant="outline" className={estadoConfig.className}>
                      {estadoConfig.label}
                    </Badge>
                    <Badge variant="outline" className="bg-accent text-accent-foreground border-accent">
                      <Shield className="w-3 h-3 mr-1" />
                      Pago Protegido
                    </Badge>
                    <Badge variant="secondary">{pedido.categoria}</Badge>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {pedido.titulo}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <span>Presupuesto: ${pedido.presupuesto.toLocaleString()} COP</span>
                    <span>{pedido.fechaCreacion}</span>
                    <span>{pedido.propuestas} propuestas</span>
                  </div>
                </div>

                {pedido.proveedor && (
                  <div className="flex items-center gap-3 bg-muted rounded-2xl p-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                      <span className="text-primary font-semibold">
                        {pedido.proveedor.nombre.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">
                          {pedido.proveedor.nombre}
                        </span>
                        {pedido.proveedor.verificado && (
                          <CheckCircle2 className="w-4 h-4 text-accent" />
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="w-3 h-3 fill-primary text-primary" />
                        <span className="text-sm text-muted-foreground">
                          {pedido.proveedor.calificacion}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                <ChevronRight className="w-5 h-5 text-muted-foreground hidden md:block" />
              </div>
            </div>
          )
        })}
      </div>

      {/* Modals */}
      <NuevaChambaModal
        open={showNuevaChambaModal}
        onClose={() => setShowNuevaChambaModal(false)}
      />
      <ProposalDetailModal
        open={!!selectedPedido}
        onClose={() => setSelectedPedido(null)}
        pedido={selectedPedido}
      />
    </div>
  )
}

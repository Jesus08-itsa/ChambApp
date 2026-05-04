"use client"

import { useState } from "react"
import { 
  X, 
  DollarSign,
  CheckCircle2,
  FileText,
  Tag
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

interface NuevaChambaModalProps {
  open: boolean
  onClose: () => void
}

const categorias = [
  { id: "programacion", nombre: "Programación", icono: "💻" },
  { id: "diseno", nombre: "Diseño", icono: "🎨" },
  { id: "redaccion", nombre: "Redacción", icono: "✍️" },
  { id: "tutorias", nombre: "Tutorías", icono: "📚" },
]

export function NuevaChambaModal({ open, onClose }: NuevaChambaModalProps) {
  const [titulo, setTitulo] = useState("")
  const [descripcion, setDescripcion] = useState("")
  const [categoria, setCategoria] = useState("")
  const [presupuesto, setPresupuesto] = useState("")
  const [publicando, setPublicando] = useState(false)
  const [publicado, setPublicado] = useState(false)

  if (!open) return null

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setPublicando(true)
    
    // Simular publicación
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setPublicando(false)
    setPublicado(true)
    
    // Cerrar después de mostrar éxito
    setTimeout(() => {
      setPublicado(false)
      setTitulo("")
      setDescripcion("")
      setCategoria("")
      setPresupuesto("")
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
        {publicado ? (
          // Success State
          <div className="p-12 text-center">
            <div className="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-accent" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              ¡Chamba Publicada!
            </h2>
            <p className="text-muted-foreground">
              Tu chamba ha sido publicada exitosamente. Pronto recibirás propuestas.
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-xl font-bold text-foreground">Nueva Chamba</h2>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onClose}
                className="rounded-xl"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Title */}
              <div className="space-y-2">
                <Label htmlFor="titulo" className="text-foreground font-medium flex items-center gap-2">
                  <FileText className="w-4 h-4" />
                  Título de la Chamba
                </Label>
                <Input
                  id="titulo"
                  type="text"
                  placeholder="Ej: Desarrollo de aplicación móvil en React Native"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  className="rounded-2xl"
                  required
                />
              </div>

              {/* Category */}
              <div className="space-y-2">
                <Label className="text-foreground font-medium flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  Categoría
                </Label>
                <div className="grid grid-cols-2 gap-3">
                  {categorias.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategoria(cat.id)}
                      className={`p-4 rounded-2xl border-2 text-left transition-all ${
                        categoria === cat.id
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <span className="text-2xl mb-2 block">{cat.icono}</span>
                      <span className="font-medium text-foreground">{cat.nombre}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label htmlFor="descripcion" className="text-foreground font-medium">
                  Descripción Detallada
                </Label>
                <Textarea
                  id="descripcion"
                  placeholder="Describe tu proyecto con el mayor detalle posible. Incluye requisitos, expectativas y cualquier información relevante..."
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                  className="rounded-2xl min-h-32 resize-none"
                  required
                />
                <p className="text-xs text-muted-foreground">
                  Una descripción clara atrae mejores propuestas
                </p>
              </div>

              {/* Budget */}
              <div className="space-y-2">
                <Label htmlFor="presupuesto" className="text-foreground font-medium">
                  Presupuesto (COP)
                </Label>
                <div className="relative">
                  <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="presupuesto"
                    type="number"
                    placeholder="0"
                    value={presupuesto}
                    onChange={(e) => setPresupuesto(e.target.value)}
                    className="pl-12 rounded-2xl text-lg"
                    required
                    min="100"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  Este será el presupuesto máximo que estás dispuesto a pagar
                </p>
              </div>

              {/* Info */}
              <div className="bg-accent/10 rounded-2xl p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent mt-0.5" />
                  <div>
                    <p className="font-medium text-foreground text-sm">
                      Pago Protegido Incluido
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Tu pago está protegido hasta que apruebes el trabajo entregado
                    </p>
                  </div>
                </div>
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
                  disabled={publicando || !categoria}
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 rounded-3xl"
                >
                  {publicando ? (
                    <span className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Publicando...
                    </span>
                  ) : (
                    "Publicar Chamba"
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

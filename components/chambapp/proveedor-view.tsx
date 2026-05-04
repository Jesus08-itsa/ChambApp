"use client"

import { useState } from "react"
import { 
  Search,
  Filter,
  Shield,
  Clock,
  CheckCircle2,
  Star,
  DollarSign,
  Calendar,
  MapPin
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { EnviarPropuestaModal } from "./enviar-propuesta-modal"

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

const categorias = ["Todas", "Programación", "Diseño", "Redacción", "Tutorías"]

export function ProveedorView() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategoria, setSelectedCategoria] = useState("Todas")
  const [selectedChamba, setSelectedChamba] = useState<Chamba | null>(null)
  const [showFilters, setShowFilters] = useState(false)

  const chambas: Chamba[] = [
    {
      id: "1",
      titulo: "Desarrollo de API REST con Node.js y Express",
      descripcion: "Necesito desarrollar una API completa para mi aplicación de e-commerce. Debe incluir autenticación JWT, manejo de productos, carrito de compras y pasarela de pago.",
      categoria: "Programación",
      presupuesto: 8000,
      fechaPublicacion: "Hace 2 horas",
      cliente: {
        nombre: "Roberto Silva",
        calificacion: 4.8,
        verificado: true,
        ubicacion: "Ciudad de México",
      },
      habilidadesRequeridas: ["Node.js", "Express", "MongoDB", "JWT"],
      propuestas: 5,
    },
    {
      id: "2",
      titulo: "Diseño de interfaz de usuario para aplicación fintech",
      descripcion: "Busco diseñador UX/UI experimentado para crear las pantallas de una aplicación de finanzas personales. Se requieren mínimo 15 pantallas en Figma.",
      categoria: "Diseño",
      presupuesto: 4500,
      fechaPublicacion: "Hace 5 horas",
      cliente: {
        nombre: "Laura González",
        calificacion: 5.0,
        verificado: true,
        ubicacion: "Guadalajara",
      },
      habilidadesRequeridas: ["Figma", "UX Design", "UI Design", "Prototyping"],
      propuestas: 12,
    },
    {
      id: "3",
      titulo: "Redacción de contenido SEO para blog tecnológico",
      descripcion: "Necesito 10 artículos de 1500 palabras cada uno sobre temas de tecnología y startups. Deben estar optimizados para SEO.",
      categoria: "Redacción",
      presupuesto: 2500,
      fechaPublicacion: "Hace 8 horas",
      cliente: {
        nombre: "Miguel Fernández",
        calificacion: 4.6,
        verificado: true,
        ubicacion: "Monterrey",
      },
      habilidadesRequeridas: ["SEO", "Redacción", "Tecnología", "Marketing"],
      propuestas: 8,
    },
    {
      id: "4",
      titulo: "Tutor de programación en Python para principiantes",
      descripcion: "Busco tutor para clases particulares de Python. Nivel principiante, 2 horas por semana durante 2 meses. Preferentemente por videollamada.",
      categoria: "Tutorías",
      presupuesto: 1200,
      fechaPublicacion: "Hace 1 día",
      cliente: {
        nombre: "Patricia Luna",
        calificacion: 4.9,
        verificado: true,
        ubicacion: "Puebla",
      },
      habilidadesRequeridas: ["Python", "Docencia", "Paciencia"],
      propuestas: 15,
    },
    {
      id: "5",
      titulo: "Desarrollo de landing page con animaciones",
      descripcion: "Necesito una landing page moderna con animaciones en React. Debe ser responsive y optimizada para conversión.",
      categoria: "Programación",
      presupuesto: 3500,
      fechaPublicacion: "Hace 3 horas",
      cliente: {
        nombre: "José Ramírez",
        calificacion: 4.7,
        verificado: false,
        ubicacion: "Querétaro",
      },
      habilidadesRequeridas: ["React", "CSS", "Animaciones", "Landing Pages"],
      propuestas: 7,
    },
  ]

  const filteredChambas = chambas.filter((chamba) => {
    const matchesSearch = chamba.titulo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      chamba.descripcion.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategoria = selectedCategoria === "Todas" || chamba.categoria === selectedCategoria
    return matchesSearch && matchesCategoria
  })

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">
          Chambas Disponibles
        </h1>
        <p className="text-muted-foreground mt-1">
          Encuentra oportunidades que se ajusten a tu perfil
        </p>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col gap-4 mb-6">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Buscar chambas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 rounded-3xl border-2"
            />
          </div>
          <Button 
            variant="outline" 
            className="rounded-3xl gap-2 md:hidden"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="w-4 h-4" />
            Filtros
          </Button>
        </div>

        {/* Category Filters */}
        <div className={`flex flex-wrap gap-2 ${showFilters ? "block" : "hidden md:flex"}`}>
          {categorias.map((categoria) => (
            <button
              key={categoria}
              onClick={() => setSelectedCategoria(categoria)}
              className={`px-4 py-2 rounded-3xl text-sm font-medium transition-all ${
                selectedCategoria === categoria
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {categoria}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <p className="text-sm text-muted-foreground mb-4">
        {filteredChambas.length} chambas encontradas
      </p>

      {/* Chambas Grid */}
      <div className="grid gap-4">
        {filteredChambas.map((chamba) => (
          <div
            key={chamba.id}
            className="bg-card border border-border rounded-3xl p-6 hover:border-primary/50 transition-all"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
              <div className="flex-1">
                {/* Badges */}
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  <Badge variant="secondary">{chamba.categoria}</Badge>
                  <Badge variant="outline" className="bg-accent text-accent-foreground border-accent">
                    <Shield className="w-3 h-3 mr-1" />
                    Pago Protegido
                  </Badge>
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {chamba.fechaPublicacion}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {chamba.titulo}
                </h3>
                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {chamba.descripcion}
                </p>

                {/* Skills */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {chamba.habilidadesRequeridas.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-muted rounded-full text-xs font-medium text-muted-foreground"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                {/* Client Info */}
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <span className="text-primary font-semibold text-sm">
                      {chamba.cliente.nombre.charAt(0)}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <div className="flex items-center gap-1">
                      <span className="text-foreground font-medium">
                        {chamba.cliente.nombre}
                      </span>
                      {chamba.cliente.verificado && (
                        <Badge variant="outline" className="text-xs py-0 px-1.5 bg-accent/10 text-accent border-accent/20">
                          <CheckCircle2 className="w-3 h-3 mr-0.5" />
                          Identidad Verificada
                        </Badge>
                      )}
                    </div>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Star className="w-3 h-3 fill-primary text-primary" />
                      {chamba.cliente.calificacion}
                    </span>
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      {chamba.cliente.ubicacion}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Side - Price & Action */}
              <div className="flex flex-row lg:flex-col items-center lg:items-end justify-between lg:justify-start gap-4">
                <div className="text-right">
                  <div className="flex items-center gap-1 text-foreground">
                    <DollarSign className="w-5 h-5" />
                    <span className="text-2xl font-bold">
                      {chamba.presupuesto.toLocaleString()}
                    </span>
                    <span className="text-sm text-muted-foreground">MXN</span>
                  </div>
                  <span className="text-sm text-muted-foreground flex items-center justify-end gap-1">
                    <Calendar className="w-3 h-3" />
                    {chamba.propuestas} propuestas
                  </span>
                </div>
                <Button 
                  onClick={() => setSelectedChamba(chamba)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-3xl px-6"
                >
                  Enviar Propuesta
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredChambas.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">
            No se encontraron chambas con los filtros seleccionados
          </p>
        </div>
      )}

      {/* Modal */}
      <EnviarPropuestaModal
        open={!!selectedChamba}
        onClose={() => setSelectedChamba(null)}
        chamba={selectedChamba}
      />
    </div>
  )
}

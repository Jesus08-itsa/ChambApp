"use client"

import { useState } from "react"
import { Search, Briefcase, Users, Shield, Star, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface LandingPageProps {
  onPublicarChamba: () => void
  onQuieroTrabajar: () => void
}

export function LandingPage({ onPublicarChamba, onQuieroTrabajar }: LandingPageProps) {
  const [searchQuery, setSearchQuery] = useState("")

  const categorias = [
    { nombre: "Programación", icono: "💻", chambas: 234 },
    { nombre: "Diseño", icono: "🎨", chambas: 187 },
    { nombre: "Redacción", icono: "✍️", chambas: 156 },
    { nombre: "Tutorías", icono: "📚", chambas: 98 },
  ]

  const testimonios = [
    {
      nombre: "María García",
      rol: "Estudiante de Ingeniería",
      texto: "Encontré ayuda para mi proyecto final en menos de 24 horas. ¡Increíble plataforma!",
      estrellas: 5,
    },
    {
      nombre: "Carlos Rodríguez",
      rol: "Diseñador Freelance",
      texto: "Como proveedor, he conseguido clientes de calidad. El sistema de pago protegido me da tranquilidad.",
      estrellas: 5,
    },
    {
      nombre: "Ana Martínez",
      rol: "Emprendedora",
      texto: "La verificación de identidad me permite confiar en los proveedores que contrato.",
      estrellas: 5,
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">ChambApp</span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#categorias" className="text-muted-foreground hover:text-foreground transition-colors">
              Categorías
            </a>
            <a href="#como-funciona" className="text-muted-foreground hover:text-foreground transition-colors">
              Cómo Funciona
            </a>
            <a href="#testimonios" className="text-muted-foreground hover:text-foreground transition-colors">
              Testimonios
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" className="text-muted-foreground">
              Iniciar Sesión
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-3xl">
              Registrarse
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-gradient-to-b from-primary/5 to-background">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 text-balance">
            Conecta tu talento con{" "}
            <span className="text-primary">oportunidades</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty">
            La plataforma que conecta solicitantes con proveedores para tareas técnicas y académicas
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-10">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="¿Qué chamba necesitas resolver hoy?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-6 text-lg rounded-3xl border-2 border-border focus:border-primary bg-card"
              />
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={onPublicarChamba}
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-3xl px-8 py-6 text-lg font-semibold"
            >
              <Briefcase className="w-5 h-5 mr-2" />
              Publicar una Chamba
            </Button>
            <Button
              onClick={onQuieroTrabajar}
              size="lg"
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary/10 rounded-3xl px-8 py-6 text-lg font-semibold"
            >
              <Users className="w-5 h-5 mr-2" />
              Quiero Trabajar
            </Button>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-card border-y border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Shield className="w-6 h-6 text-accent" />
              <span className="font-medium">Pago Protegido</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <CheckCircle2 className="w-6 h-6 text-accent" />
              <span className="font-medium">Identidad Verificada</span>
            </div>
            <div className="flex items-center gap-2 text-muted-foreground">
              <Star className="w-6 h-6 text-accent" />
              <span className="font-medium">Sistema de Calificaciones</span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section id="categorias" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
            Explora Categorías
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
            Encuentra el servicio perfecto para tus necesidades
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categorias.map((categoria) => (
              <div
                key={categoria.nombre}
                className="bg-card border border-border rounded-3xl p-6 text-center hover:border-primary hover:shadow-lg transition-all cursor-pointer group"
              >
                <div className="text-4xl mb-4">{categoria.icono}</div>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {categoria.nombre}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  {categoria.chambas} chambas disponibles
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="como-funciona" className="py-20 bg-muted/50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
            Cómo Funciona
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
            Tres simples pasos para conseguir lo que necesitas
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-3xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-foreground">1</span>
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-2">Publica tu Chamba</h3>
              <p className="text-muted-foreground">
                Describe lo que necesitas y establece tu presupuesto
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-3xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-foreground">2</span>
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-2">Recibe Propuestas</h3>
              <p className="text-muted-foreground">
                Proveedores verificados te enviarán sus ofertas
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary rounded-3xl flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl font-bold text-primary-foreground">3</span>
              </div>
              <h3 className="font-semibold text-lg text-foreground mb-2">Elige y Colabora</h3>
              <p className="text-muted-foreground">
                Selecciona al mejor proveedor y trabaja con confianza
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonios" className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-foreground mb-4">
            Lo Que Dicen Nuestros Usuarios
          </h2>
          <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
            Miles de personas ya confían en ChambApp
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonios.map((testimonio, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-3xl p-6"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonio.estrellas)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-foreground mb-4">{`"${testimonio.texto}"`}</p>
                <div>
                  <p className="font-semibold text-foreground">{testimonio.nombre}</p>
                  <p className="text-sm text-muted-foreground">{testimonio.rol}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            ¿Listo para Empezar?
          </h2>
          <p className="text-primary-foreground/80 mb-8 max-w-xl mx-auto">
            Únete a miles de personas que ya están conectando talento con oportunidades
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={onPublicarChamba}
              size="lg"
              className="bg-card text-primary hover:bg-card/90 rounded-3xl px-8 py-6 text-lg font-semibold"
            >
              Publicar una Chamba
            </Button>
            <Button
              onClick={onQuieroTrabajar}
              size="lg"
              variant="outline"
              className="border-2 border-card text-primary-foreground hover:bg-card/10 rounded-3xl px-8 py-6 text-lg font-semibold"
            >
              Quiero Trabajar
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-foreground">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
                <Briefcase className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="text-lg font-bold text-background">ChambApp</span>
            </div>
            <p className="text-background/70 text-center">
              ChambApp - Proyecto de Jesus Trocha - Fundación de Educación Superior San José
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

"use client"

import { useState } from "react"
import { 
  Briefcase, 
  ArrowLeft, 
  Bell, 
  User, 
  Settings,
  Menu,
  X
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { ClienteView } from "./cliente-view"
import { ProveedorView } from "./proveedor-view"

interface DashboardProps {
  initialMode: "cliente" | "proveedor"
  onBack: () => void
}

export function Dashboard({ initialMode, onBack }: DashboardProps) {
  const [mode, setMode] = useState<"cliente" | "proveedor">(initialMode)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Left side */}
            <div className="flex items-center gap-4">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onBack}
                className="rounded-xl"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
                  <Briefcase className="w-4 h-4 text-primary-foreground" />
                </div>
                <span className="text-lg font-bold text-foreground hidden sm:block">ChambApp</span>
              </div>
            </div>

            {/* Mode Switch - Desktop */}
            <div className="hidden md:flex items-center gap-3 bg-muted rounded-3xl p-1.5">
              <button
                onClick={() => setMode("cliente")}
                className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all ${
                  mode === "cliente"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Modo Cliente
              </button>
              <button
                onClick={() => setMode("proveedor")}
                className={`px-4 py-2 rounded-2xl text-sm font-medium transition-all ${
                  mode === "proveedor"
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                Modo Proveedor
              </button>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="rounded-xl relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-xl hidden sm:flex">
                <Settings className="w-5 h-5" />
              </Button>
              <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <Button 
                variant="ghost" 
                size="icon" 
                className="md:hidden rounded-xl"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Mobile Mode Switch */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between bg-muted rounded-3xl p-2">
                <span className="text-sm text-muted-foreground px-2">
                  {mode === "cliente" ? "Modo Cliente" : "Modo Proveedor"}
                </span>
                <Switch
                  checked={mode === "proveedor"}
                  onCheckedChange={(checked) => setMode(checked ? "proveedor" : "cliente")}
                />
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {mode === "cliente" ? <ClienteView /> : <ProveedorView />}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-6 mt-auto">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm text-muted-foreground">
            ChambApp - Proyecto de Jesus Trocha - Fundación de Educación Superior San José
          </p>
        </div>
      </footer>
    </div>
  )
}

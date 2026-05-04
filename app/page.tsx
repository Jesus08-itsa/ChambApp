"use client"

import { useState } from "react"
import { LandingPage } from "@/components/chambapp/landing-page"
import { Dashboard } from "@/components/chambapp/dashboard"

export default function Home() {
  const [view, setView] = useState<"landing" | "dashboard">("landing")
  const [initialMode, setInitialMode] = useState<"cliente" | "proveedor">("cliente")

  const handlePublicarChamba = () => {
    setInitialMode("cliente")
    setView("dashboard")
  }

  const handleQuieroTrabajar = () => {
    setInitialMode("proveedor")
    setView("dashboard")
  }

  const handleBackToLanding = () => {
    setView("landing")
  }

  if (view === "dashboard") {
    return <Dashboard initialMode={initialMode} onBack={handleBackToLanding} />
  }

  return (
    <LandingPage 
      onPublicarChamba={handlePublicarChamba}
      onQuieroTrabajar={handleQuieroTrabajar}
    />
  )
}

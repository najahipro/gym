"use client"

import { useState } from "react"
import { LandingPage } from "@/components/landing-page"
import { AdminDashboard } from "@/components/admin-dashboard"

export default function Home() {
  const [currentView, setCurrentView] = useState<'public' | 'admin'>('public')

  if (currentView === 'admin') {
    return <AdminDashboard onReturn={() => setCurrentView('public')} />
  }

  return <LandingPage onAdminClick={() => setCurrentView('admin')} />
}

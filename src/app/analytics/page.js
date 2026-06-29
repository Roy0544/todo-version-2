"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { 
  LayoutDashboard, 
  FileText, 
  BarChart3, 
  Settings, 
  LogOut, 
  Moon, 
  Sun, 
  CheckCircle2, 
  Megaphone, 
  CalendarClock, 
  TrendingUp, 
  Minus, 
  AlertTriangle,
  Clock
} from "lucide-react"

import { Progress } from "@/components/ui/progress"

export default function Analytics() {
  const [isDarkMode, setIsDarkMode] = useState(false)

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDarkMode])

  return (
    <div className="min-h-screen font-sans flex bg-background text-foreground transition-colors duration-200">
      
      {/* SideNavBar */}
      <nav className="hidden md:flex bg-background border-r border-border fixed left-0 top-0 h-full w-64 flex-col z-40 transition-colors duration-200">
        <div className="p-6 border-b border-border flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold text-lg">
            CF
          </div>
          <div>
            <h1 className="font-semibold text-lg text-foreground tracking-tight">CreatorFlow</h1>
            <p className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground">Productivity Hub</p>
          </div>
        </div>

        <div className="flex-1 py-6 px-3 flex flex-col gap-1">
          <Link href="/" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-accent/40 transition-colors rounded-lg">
            <LayoutDashboard className="w-5 h-5" />
            Dashboard
          </Link>
          <Link href="/templates" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-accent/40 transition-colors rounded-lg">
            <FileText className="w-5 h-5" />
            Templates
          </Link>
          <Link href="/analytics" className="flex items-center gap-3 px-4 py-3 text-primary font-bold border-r-4 border-primary rounded-lg bg-accent/40 transition-all hover:bg-accent/60">
            <BarChart3 className="w-5 h-5" />
            Analytics
          </Link>
          <Link href="/settings" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-accent/40 transition-colors rounded-lg">
            <Settings className="w-5 h-5" />
            Settings
          </Link>
        </div>

        <div className="p-6 border-t border-border">
          <button className="flex w-full items-center gap-3 px-4 py-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors rounded-lg active:scale-95">
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col md:ml-64 w-full min-h-screen">
        
        {/* TopAppBar */}
        <header className="bg-background/80 backdrop-blur-md flex justify-between items-center h-16 px-8 sticky top-0 z-30 border-b border-border transition-colors duration-200">
          <div className="md:hidden flex items-center gap-2">
            <span className="font-bold text-lg text-foreground">CreatorFlow</span>
          </div>

          <div className="hidden md:flex flex-1 items-center gap-4">
            <h2 className="text-sm font-semibold text-foreground">Productivity Analytics</h2>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full hover:bg-muted/50"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <div className="w-8 h-8 rounded-full border border-border bg-[#d2bbff] flex items-center justify-center text-xs font-bold text-[#25005a]">
              U
            </div>
          </div>
        </header>

        {/* Main Canvas */}
        <main className="flex-1 p-8 bg-background">
          <div className="max-w-5xl mx-auto flex flex-col gap-8">
            
            {/* Page Header */}
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight mb-1">Productivity Analytics</h1>
              <p className="text-sm text-muted-foreground">Track your progress and stay on top of your goals.</p>
            </div>

            {/* Summary Cards Bento Grid */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Card 1 */}
              <div className="bg-card border border-border rounded-xl p-5 relative overflow-hidden group shadow-xs">
                <div className="flex justify-between items-start">
                  <h3 className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground">Tasks Completed This Week</h3>
                  <div className="bg-[#dae2fd] dark:bg-muted p-2 rounded-full text-primary">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-3xl font-bold text-foreground">12</span>
                  <div className="flex items-center gap-1 text-emerald-500 mt-1 text-xs font-semibold">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>+2 from last week</span>
                  </div>
                </div>
              </div>

              {/* Card 2 */}
              <div className="bg-card border border-border rounded-xl p-5 relative overflow-hidden group shadow-xs">
                <div className="flex justify-between items-start">
                  <h3 className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground">Active Campaigns</h3>
                  <div className="bg-secondary/10 p-2 rounded-full text-secondary">
                    <Megaphone className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-3xl font-bold text-foreground">3</span>
                  <div className="flex items-center gap-1 text-muted-foreground mt-1 text-xs font-semibold">
                    <Minus className="w-3.5 h-3.5" />
                    <span>No change</span>
                  </div>
                </div>
              </div>

              {/* Card 3 */}
              <div className="bg-card border border-border rounded-xl p-5 relative overflow-hidden group shadow-xs">
                <div className="flex justify-between items-start">
                  <h3 className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground">Upcoming Deadlines</h3>
                  <div className="bg-red-500/10 p-2 rounded-full text-red-500">
                    <CalendarClock className="w-4 h-4" />
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-3xl font-bold text-foreground">5</span>
                  <div className="flex items-center gap-1 text-red-500 mt-1 text-xs font-semibold">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>2 within 48h</span>
                  </div>
                </div>
              </div>

            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Task Breakdown */}
              <section className="bg-card border border-border rounded-xl p-6 shadow-xs">
                <h3 className="text-base font-bold text-foreground mb-6">Task Breakdown by Priority</h3>
                <div className="space-y-6">
                  {/* High */}
                  <div>
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-xs font-semibold text-foreground">High Priority</span>
                      <span className="text-xs text-muted-foreground font-semibold">70%</span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-red-500 rounded-full" style={{ width: "70%" }}></div>
                    </div>
                  </div>
                  {/* Medium */}
                  <div>
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-xs font-semibold text-foreground">Medium Priority</span>
                      <span className="text-xs text-muted-foreground font-semibold">45%</span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-amber-500 rounded-full" style={{ width: "45%" }}></div>
                    </div>
                  </div>
                  {/* Low */}
                  <div>
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-xs font-semibold text-foreground">Low Priority</span>
                      <span className="text-xs text-muted-foreground font-semibold">20%</span>
                    </div>
                    <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 rounded-full" style={{ width: "20%" }}></div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Recent Activity Timeline */}
              <section className="bg-card border border-border rounded-xl p-6 shadow-xs">
                <h3 className="text-base font-bold text-foreground mb-6">Recent Activity</h3>
                <div className="relative border-l-2 border-muted ml-3 space-y-6 pb-2">
                  
                  {/* Timeline 1 */}
                  <div className="relative pl-6">
                    <div className="absolute w-3 h-3 bg-primary rounded-full -left-[7px] top-1.5 ring-4 ring-card"></div>
                    <p className="text-sm font-semibold text-foreground">Drafted video script for skincare brand</p>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      2 hours ago
                    </p>
                  </div>
                  
                  {/* Timeline 2 */}
                  <div className="relative pl-6">
                    <div className="absolute w-3 h-3 bg-secondary rounded-full -left-[7px] top-1.5 ring-4 ring-card"></div>
                    <p className="text-sm font-semibold text-foreground">Edited recent Instagram reel</p>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      5 hours ago
                    </p>
                  </div>
                  
                  {/* Timeline 3 */}
                  <div className="relative pl-6">
                    <div className="absolute w-3 h-3 bg-muted-foreground rounded-full -left-[7px] top-1.5 ring-4 ring-card"></div>
                    <p className="text-sm font-semibold text-foreground">Submitted post draft for approval</p>
                    <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      Yesterday
                    </p>
                  </div>

                </div>
              </section>

            </div>

          </div>
        </main>
      </div>

    </div>
  )
}

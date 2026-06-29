"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { 
  LayoutDashboard, 
  FileText, 
  BarChart3, 
  Settings, 
  LogOut, 
  Search, 
  Plus, 
  Moon, 
  Sun, 
  MoreVertical,
  Play,
  CheckSquare
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export default function Templates() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  const defaultTemplates = [
    {
      id: "1",
      title: "Instagram Brand Collaboration",
      description: "Standard workflow for sponsored Reels.",
      subtasks: ["Draft Script", "Film Video", "Edit", "Submit Preview", "Publish Post"]
    },
    {
      id: "2",
      title: "Weekly Content Batching",
      description: "Brainstorming and scripting session.",
      subtasks: ["Research Trends", "Write Hooks", "Outline Scripts"]
    },
    {
      id: "3",
      title: "Admin & Outreach",
      description: "Weekly pitch to new brands.",
      subtasks: ["Update Media Kit", "Find Emails", "Send Pitches", "Follow Up"]
    }
  ]

  const [templates, setTemplates] = useState(defaultTemplates)

  useEffect(() => {
    setIsMounted(true)
    const savedTemplates = localStorage.getItem("creatorflow_templates")
    if (savedTemplates) {
      try {
        setTemplates(JSON.parse(savedTemplates))
      } catch (e) {}
    }
    const savedTheme = localStorage.getItem("creatorflow_darkmode")
    if (savedTheme) {
      setIsDarkMode(savedTheme === "true")
    }
  }, [])

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("creatorflow_templates", JSON.stringify(templates))
    }
  }, [templates, isMounted])

  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("creatorflow_darkmode", isDarkMode.toString())
    }
    if (isDarkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDarkMode, isMounted])

  const [searchQuery, setSearchQuery] = useState("")

  const filteredTemplates = templates.filter(t => 
    t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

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
          <Link href="/templates" className="flex items-center gap-3 px-4 py-3 text-primary font-bold border-r-4 border-primary rounded-lg bg-accent/40 transition-all hover:bg-accent/60">
            <FileText className="w-5 h-5" />
            Templates
          </Link>
          <Link href="/analytics" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-accent/40 transition-colors rounded-lg">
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
            <div className="relative w-96">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search templates..." 
                className="w-full pl-9 pr-4 py-2 bg-muted/30 border-border rounded-full text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-transparent transition-all h-8"
              />
            </div>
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
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-foreground tracking-tight mb-1">Campaign Templates</h1>
                <p className="text-sm text-muted-foreground max-w-xl">
                  Standardize your workflows. Create, edit, and apply reusable task structures for recurring creator campaigns.
                </p>
              </div>
              <Button className="bg-primary text-primary-foreground hover:bg-primary/95 text-xs font-semibold py-2 px-4 rounded-lg flex items-center gap-1.5 shrink-0 self-start sm:self-center">
                <Plus className="w-4 h-4" />
                Create New Template
              </Button>
            </div>

            {/* Grid */}
            {filteredTemplates.length === 0 ? (
              <div className="p-12 text-center border border-dashed border-border rounded-xl bg-card">
                <p className="text-sm text-muted-foreground">No templates match your search.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTemplates.map(t => (
                  <div 
                    key={t.id} 
                    className="bg-card border border-border rounded-xl p-5 flex flex-col hover:border-primary/30 transition-colors duration-300 relative group overflow-hidden shadow-xs"
                  >
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    <div className="mb-4 flex items-start justify-between">
                      <div>
                        <h2 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">{t.title}</h2>
                        <p className="text-xs text-muted-foreground mt-1">{t.description}</p>
                      </div>
                      <button className="text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-muted/50 transition-colors">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="mb-6 flex-1">
                      <Badge className="bg-secondary/10 text-secondary hover:bg-secondary/20 px-2.5 py-0.5 rounded-full text-[10px] font-bold border-none uppercase flex items-center gap-1 w-fit mb-3">
                        <CheckSquare className="w-3 h-3" />
                        {t.subtasks.length} Subtasks
                      </Badge>
                      <div className="space-y-2">
                        {t.subtasks.slice(0, 3).map((subtask, index) => (
                          <div key={index} className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-border mt-0.5"></div>
                            <span className="text-xs text-foreground line-clamp-1">{subtask}</span>
                          </div>
                        ))}
                        {t.subtasks.length > 3 && (
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <div className="w-1.5 h-1.5 rounded-full bg-border/55 mt-0.5"></div>
                            <span className="text-xs italic">+{t.subtasks.length - 3} more</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <Button 
                      variant="outline" 
                      className="w-full text-xs font-semibold py-2 rounded-lg flex items-center justify-center gap-1.5 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-transparent transition-all"
                    >
                      <Play className="w-3.5 h-3.5" />
                      Use Template
                    </Button>
                  </div>
                ))}
              </div>
            )}

          </div>
        </main>
      </div>

    </div>
  )
}

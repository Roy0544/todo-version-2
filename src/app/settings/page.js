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
  User,
  Bell,
  Lock,
  Palette
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function SettingsPage() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  const [username, setUsername] = useState("Creator Profile")
  const [email, setEmail] = useState("creator@creatorflow.com")
  const [emailNotifications, setEmailNotifications] = useState(true)

  // Load from LocalStorage on mount
  useEffect(() => {
    setIsMounted(true)
    const savedSettings = localStorage.getItem("creatorflow_settings")
    if (savedSettings) {
      try {
        const { username, email, emailNotifications } = JSON.parse(savedSettings)
        if (username) setUsername(username)
        if (email) setEmail(email)
        if (emailNotifications !== undefined) setEmailNotifications(emailNotifications)
      } catch (e) {}
    }
    const savedTheme = localStorage.getItem("creatorflow_darkmode")
    if (savedTheme) {
      setIsDarkMode(savedTheme === "true")
    }
  }, [])

  // Save theme to LocalStorage and toggle class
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

  const handleSaveChanges = () => {
    const settings = { username, email, emailNotifications }
    localStorage.setItem("creatorflow_settings", JSON.stringify(settings))
    alert("Settings saved successfully!")
  }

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
          <Link href="/analytics" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-foreground hover:bg-accent/40 transition-colors rounded-lg">
            <BarChart3 className="w-5 h-5" />
            Analytics
          </Link>
          <Link href="/settings" className="flex items-center gap-3 px-4 py-3 text-primary font-bold border-r-4 border-primary rounded-lg bg-accent/40 transition-all hover:bg-accent/60">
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
            <h2 className="text-sm font-semibold text-foreground">Settings</h2>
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
          <div className="max-w-3xl mx-auto flex flex-col gap-8">
            
            {/* Page Header */}
            <div>
              <h1 className="text-2xl font-bold text-foreground tracking-tight mb-1">Settings</h1>
              <p className="text-sm text-muted-foreground">Manage your creator profile and application preferences.</p>
            </div>

            {/* Profile Section */}
            <section className="bg-card border border-border rounded-xl p-6 shadow-xs flex flex-col gap-6">
              <div className="flex items-center gap-2 pb-4 border-b border-border">
                <User className="w-5 h-5 text-secondary" />
                <h3 className="text-base font-bold text-foreground">Profile Settings</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-foreground">Display Name</label>
                  <Input 
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Display name" 
                    className="w-full h-9 bg-background border-border text-sm"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold text-foreground">Email Address</label>
                  <Input 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address" 
                    className="w-full h-9 bg-background border-border text-sm"
                    type="email"
                  />
                </div>
              </div>

              <Button onClick={handleSaveChanges} className="w-fit bg-primary text-primary-foreground hover:bg-primary/95 text-xs font-semibold px-4 h-8 rounded-lg self-end">
                Save Changes
              </Button>
            </section>

            {/* Preferences Section */}
            <section className="bg-card border border-border rounded-xl p-6 shadow-xs flex flex-col gap-6">
              <div className="flex items-center gap-2 pb-4 border-b border-border">
                <Palette className="w-5 h-5 text-secondary" />
                <h3 className="text-base font-bold text-foreground">Application Preferences</h3>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <h4 className="text-sm font-semibold text-foreground">Dark Theme</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">Toggle default appearance of the platform.</p>
                </div>
                <button 
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ${
                    isDarkMode ? "bg-primary" : "bg-muted"
                  }`}
                >
                  <div 
                    className={`bg-card w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                      isDarkMode ? "translate-x-5" : ""
                    }`}
                  />
                </button>
              </div>
            </section>

            {/* Notifications Section */}
            <section className="bg-card border border-border rounded-xl p-6 shadow-xs flex flex-col gap-6">
              <div className="flex items-center gap-2 pb-4 border-b border-border">
                <Bell className="w-5 h-5 text-secondary" />
                <h3 className="text-base font-bold text-foreground">Notification Settings</h3>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <h4 className="text-sm font-semibold text-foreground">Email Alerts</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">Receive daily digests of your active campaigns and deadlines.</p>
                </div>
                <button 
                  onClick={() => setEmailNotifications(!emailNotifications)}
                  className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors duration-200 ${
                    emailNotifications ? "bg-primary" : "bg-muted"
                  }`}
                >
                  <div 
                    className={`bg-card w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ${
                      emailNotifications ? "translate-x-5" : ""
                    }`}
                  />
                </button>
              </div>
            </section>

          </div>
        </main>
      </div>

    </div>
  )
}

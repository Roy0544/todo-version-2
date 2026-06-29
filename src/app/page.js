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
  ChevronUp, 
  Minus, 
  ChevronDown,
  Check,
  X,
  AlignLeft,
  CheckSquare,
  Trash2,
  Calendar,
  Tag
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function Dashboard() {
  // Theme State
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  // Default Tasks List
  const defaultTasks = [
    {
      id: "1",
      title: "Draft video script for skincare brand",
      tag: "Brand Deal",
      priority: "High",
      status: "In Progress",
      due: "Tomorrow",
      dueDate: "2023-11-16",
      description: "The client wants a 60-second vertical video focusing on the hydrating properties of the new night serum.\nTone should be authoritative yet approachable.\nKey selling points:\n- Vegan formulation\n- Contains hyaluronic acid and squalane\n- Wake up with glowing skin\n\nNeed to finalize script by Thursday for client review before shooting on Monday.",
      subtasks: [
        { id: "s1", title: "Set up lighting", completed: true },
        { id: "s2", title: "Film A-roll", completed: true },
        { id: "s3", title: "Record voiceover", completed: false }
      ],
      tags: ["Skincare", "Video"]
    },
    {
      id: "2",
      title: "Edit recent Instagram reel",
      tag: "Content",
      priority: "Medium",
      status: "Pending",
      due: "Friday",
      dueDate: "2023-11-17",
      description: "Edit the behind-the-scenes content filmed yesterday. Add background music, color grade the shots, and add subtitles.",
      subtasks: [
        { id: "s4", title: "Color grading", completed: false },
        { id: "s5", title: "Add captions", completed: false }
      ],
      tags: ["Reel", "Editing"]
    },
    {
      id: "3",
      title: "Submit post draft for approval",
      tag: "Admin",
      priority: "High",
      status: "Pending",
      due: "Monday",
      dueDate: "2023-11-20",
      description: "Send the draft link of the sponsored post to the agency contact for approval.",
      subtasks: [
        { id: "s6", title: "Check compliance checklist", completed: true },
        { id: "s7", title: "Generate link", completed: false }
      ],
      tags: ["Outreach", "Admin"]
    }
  ]

  // Task List State
  const [tasks, setTasks] = useState(defaultTasks)

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [tagFilter, setTagFilter] = useState("all")

  // Detailed Task Modal & State
  const [detailTag, setDetailTag] = useState("Brand Deal")
  const [selectedTask, setSelectedTask] = useState(null)
  const [detailTitle, setDetailTitle] = useState("")
  const [detailDescription, setDetailDescription] = useState("")
  const [detailStatus, setDetailStatus] = useState("Pending")
  const [detailPriority, setDetailPriority] = useState("Medium")
  const [detailDueDate, setDetailDueDate] = useState("")
  const [detailSubtasks, setDetailSubtasks] = useState([])
  const [detailTags, setDetailTags] = useState([])
  const [newSubtaskTitle, setNewSubtaskTitle] = useState("")
  const [newTagTitle, setNewTagTitle] = useState("")
  const [isAddingTag, setIsAddingTag] = useState(false)

  // Load from LocalStorage on mount
  useEffect(() => {
    setIsMounted(true)
    const savedTasks = localStorage.getItem("creatorflow_tasks")
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks))
      } catch (e) {
        console.error("Failed to parse tasks from localStorage", e)
      }
    }
    const savedTheme = localStorage.getItem("creatorflow_darkmode")
    if (savedTheme) {
      setIsDarkMode(savedTheme === "true")
    }
  }, [])

  // Save tasks to LocalStorage when they change
  useEffect(() => {
    if (isMounted) {
      localStorage.setItem("creatorflow_tasks", JSON.stringify(tasks))
    }
  }, [tasks, isMounted])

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

  // Open Detail Modal & Initialize local state
  const handleOpenDetailModal = (task) => {
    setSelectedTask(task)
    setDetailTitle(task.title)
    setDetailDescription(task.description || "")
    setDetailStatus(task.status || "Pending")
    setDetailPriority(task.priority || "Medium")
    setDetailDueDate(task.dueDate || "")
    setDetailSubtasks(task.subtasks ? [...task.subtasks] : [])
    setDetailTags(task.tags ? [...task.tags] : [])
    setDetailTag(task.tag || "Brand Deal")
    setNewSubtaskTitle("")
    setNewTagTitle("")
    setIsAddingTag(false)
  }

  // Open Create Modal & Initialize empty state
  const handleOpenCreateModal = () => {
    const today = new Date()
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    setSelectedTask({
      id: "new",
      isCreate: true,
      title: "",
      description: "",
      status: "Pending",
      priority: "Medium",
      dueDate: todayStr,
      subtasks: [],
      tags: ["Brand Deal"],
      tag: "Brand Deal"
    })
    setDetailTitle("")
    setDetailDescription("")
    setDetailStatus("Pending")
    setDetailPriority("Medium")
    setDetailDueDate(todayStr)
    setDetailSubtasks([])
    setDetailTags(["Brand Deal"])
    setDetailTag("Brand Deal")
    setNewSubtaskTitle("")
    setNewTagTitle("")
    setIsAddingTag(false)
  }

  // Handle Checkbox Change on main list
  const handleToggleTaskMain = (id) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        const nextStatus = task.status === "Completed" ? "Pending" : "Completed"
        return { ...task, status: nextStatus }
      }
      return task
    }))
  }

  // Save Detail Modal Changes (handles both create and edit)
  const handleSaveDetailChanges = () => {
    if (!detailTitle.trim()) return

    // Convert dueDate back to user friendly due string
    let userDue = "Tomorrow"
    if (detailDueDate) {
      const today = new Date()
      const todayMidnight = new Date(today.getFullYear(), today.getMonth(), today.getDate())
      
      const parts = detailDueDate.split('-')
      const dueMidnight = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]))
      
      const diffTime = dueMidnight - todayMidnight
      const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24))
      
      if (diffDays === 0) userDue = "Today"
      else if (diffDays === 1) userDue = "Tomorrow"
      else if (diffDays > 1 && diffDays <= 7) {
        const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]
        userDue = days[dueMidnight.getDay()]
      } else {
        userDue = detailDueDate
      }
    }

    if (selectedTask.isCreate) {
      const newTask = {
        id: Date.now().toString(),
        title: detailTitle,
        description: detailDescription,
        status: detailStatus,
        priority: detailPriority,
        dueDate: detailDueDate,
        due: userDue,
        subtasks: detailSubtasks,
        tags: detailTags,
        tag: detailTag
      }
      setTasks([...tasks, newTask])
    } else {
      setTasks(tasks.map(task => {
        if (task.id === selectedTask.id) {
          return {
            ...task,
            title: detailTitle,
            description: detailDescription,
            status: detailStatus,
            priority: detailPriority,
            dueDate: detailDueDate,
            due: userDue,
            subtasks: detailSubtasks,
            tags: detailTags,
            tag: detailTag
          }
        }
        return task
      }))
    }

    setSelectedTask(null)
  }

  // Delete Task
  const handleDeleteTask = () => {
    setTasks(tasks.filter(task => task.id !== selectedTask.id))
    setSelectedTask(null)
  }

  // Add subtask inside detail modal
  // Add subtask inside detail modal
  const handleAddSubtaskDetail = (e) => {
    if (e.key === "Enter") {
      e.preventDefault()
      if (newSubtaskTitle.trim()) {
        const newSub = {
          id: Date.now().toString(),
          title: newSubtaskTitle,
          completed: false
        }
        setDetailSubtasks([...detailSubtasks, newSub])
        setNewSubtaskTitle("")
      }
    }
  }

  // Toggle subtask completion in detail modal
  const handleToggleSubtaskDetail = (subId) => {
    setDetailSubtasks(detailSubtasks.map(sub => {
      if (sub.id === subId) {
        return { ...sub, completed: !sub.completed }
      }
      return sub
    }))
  }

  // Delete subtask in detail modal
  const handleDeleteSubtaskDetail = (subId) => {
    setDetailSubtasks(detailSubtasks.filter(sub => sub.id !== subId))
  }

  // Add tag in detail modal
  const handleAddTagDetail = () => {
    if (newTagTitle.trim() && !detailTags.includes(newTagTitle.trim())) {
      setDetailTags([...detailTags, newTagTitle.trim()])
      setNewTagTitle("")
      setIsAddingTag(false)
    }
  }

  // Remove tag in detail modal
  const handleRemoveTagDetail = (tagToRemove) => {
    setDetailTags(detailTags.filter(t => t !== tagToRemove))
  }

  // Subtask progress calculations for Detail Modal
  const completedSubtasksCount = detailSubtasks.filter(s => s.completed).length
  const totalSubtasksCount = detailSubtasks.length
  const subtaskProgressPercent = totalSubtasksCount > 0 
    ? Math.round((completedSubtasksCount / totalSubtasksCount) * 100) 
    : 0

  // Filtering Logic
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesStatus = statusFilter === "all" || 
      (statusFilter === "in_progress" && task.status === "In Progress") ||
      (statusFilter === "pending" && task.status === "Pending") ||
      (statusFilter === "completed" && task.status === "Completed")
    
    const matchesPriority = priorityFilter === "all" || task.priority === priorityFilter
    const matchesTag = tagFilter === "all" || task.tag === tagFilter

    return matchesSearch && matchesStatus && matchesPriority && matchesTag
  })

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
          <Link href="/" className="flex items-center gap-3 px-4 py-3 text-primary font-bold border-r-4 border-primary rounded-lg bg-accent/40 transition-all hover:bg-accent/60">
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
          {/* Mobile Brand */}
          <div className="md:hidden flex items-center gap-2">
            <span className="font-bold text-lg text-foreground">CreatorFlow</span>
          </div>

          {/* Search Input (Desktop) */}
          <div className="hidden md:flex flex-1 items-center gap-4">
            <div className="relative w-96">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search everywhere..." 
                className="w-full pl-9 pr-4 py-2 bg-muted/30 border-border rounded-full text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-transparent transition-all h-8"
              />
            </div>
          </div>

          {/* Actions & Profile */}
          <div className="flex items-center gap-4">
            <Button 
              onClick={handleOpenCreateModal}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-1.5 h-8 rounded-lg text-xs font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              New Campaign
            </Button>

            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="text-muted-foreground hover:text-foreground transition-colors p-2 rounded-full hover:bg-muted/50"
              title="Toggle Dark Mode"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            <div className="w-8 h-8 rounded-full border border-border bg-[#d2bbff] flex items-center justify-center text-xs font-bold text-[#25005a] cursor-pointer hover:opacity-90 transition-opacity">
              U
            </div>
          </div>
        </header>

        {/* Main Canvas */}
        <main className="flex-1 p-8 bg-background">
          <div className="max-w-5xl mx-auto flex flex-col gap-8">
            
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <h2 className="text-2xl font-bold text-foreground tracking-tight">Dashboard</h2>
                <p className="text-sm text-muted-foreground">Manage your tasks and active campaigns.</p>
              </div>
              <Button 
                onClick={handleOpenCreateModal}
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 h-9 rounded-lg text-xs font-semibold hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-1.5 shrink-0 self-start sm:self-center"
              >
                <Plus className="w-4 h-4" />
                Create Task
              </Button>
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4 justify-between items-start md:items-center p-4 bg-card border border-border rounded-xl shadow-xs transition-colors duration-200">
              <div className="relative flex-1 max-w-md w-full">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tasks..." 
                  className="w-full pl-9 pr-4 py-2 bg-background border-border rounded-lg text-xs"
                />
              </div>

              <div className="flex flex-wrap gap-3 w-full md:w-auto">
                {/* Status Dropdown */}
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-36 h-9 text-xs bg-background border-border text-foreground">
                    <SelectValue placeholder="Status: All" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="all">Status: All</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                  </SelectContent>
                </Select>

                {/* Priority Dropdown */}
                <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                  <SelectTrigger className="w-36 h-9 text-xs bg-background border-border text-foreground">
                    <SelectValue placeholder="Priority: All" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="all">Priority: All</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="Low">Low</SelectItem>
                  </SelectContent>
                </Select>

                {/* Tag Dropdown */}
                <Select value={tagFilter} onValueChange={setTagFilter}>
                  <SelectTrigger className="w-36 h-9 text-xs bg-background border-border text-foreground">
                    <SelectValue placeholder="Tags: All" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    <SelectItem value="all">Tags: All</SelectItem>
                    <SelectItem value="Brand Deal">Brand Deal</SelectItem>
                    <SelectItem value="Content">Content</SelectItem>
                    <SelectItem value="Admin">Admin</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Task List */}
            {filteredTasks.length === 0 ? (
              <div className="p-12 text-center border border-dashed border-border rounded-xl bg-card">
                <p className="text-sm text-muted-foreground">No tasks found matching current filters.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {filteredTasks.map(task => {
                  const isCompleted = task.status === "Completed"
                  
                  // Setup priority styles
                  let priorityColor = "text-muted-foreground"
                  let priorityBorder = "bg-border/30"
                  let PriorityIcon = Minus
                  if (task.priority === "High") {
                    priorityColor = "text-red-500"
                    priorityBorder = "bg-red-500 animate-pulse"
                    PriorityIcon = ChevronUp
                  } else if (task.priority === "Medium") {
                    priorityColor = "text-amber-500"
                    priorityBorder = "bg-amber-500"
                    PriorityIcon = Minus
                  } else if (task.priority === "Low") {
                    priorityColor = "text-blue-500"
                    priorityBorder = "bg-blue-500"
                    PriorityIcon = ChevronDown
                  }

                  // Tag styling
                  let tagBg = "bg-secondary/10 text-secondary"
                  if (task.tag === "Content") tagBg = "bg-emerald-500/10 text-emerald-500"
                  if (task.tag === "Admin") tagBg = "bg-orange-500/10 text-orange-500"

                  return (
                    <div 
                      key={task.id} 
                      className={`group flex items-center justify-between p-4 bg-card border border-border rounded-xl hover:bg-accent/10 hover:border-primary/20 transition-all duration-150 relative overflow-hidden shadow-xs cursor-pointer ${
                        isCompleted ? "opacity-60" : ""
                      }`}
                      onClick={() => handleOpenDetailModal(task)}
                    >
                      {/* Priority Left Bar Indicator */}
                      <div className={`absolute left-0 top-0 bottom-0 w-1 rounded-l-xl ${priorityBorder}`}></div>
                      
                      <div className="flex items-center gap-4 pl-2">
                        {/* Checkbox */}
                        <div 
                          className={`w-5 h-5 rounded border border-border flex items-center justify-center transition-all ${
                            isCompleted ? "bg-primary border-primary text-primary-foreground" : "bg-background hover:border-primary"
                          }`}
                          onClick={(e) => {
                            e.stopPropagation() // Prevent modal from opening when clicking checkbox
                            handleToggleTaskMain(task.id)
                          }}
                        >
                          {isCompleted && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                        </div>

                        {/* Title & Info */}
                        <div className="flex flex-col">
                          <span className={`text-sm font-semibold transition-all ${
                            isCompleted ? "line-through text-muted-foreground" : "text-foreground"
                          }`}>
                            {task.title}
                          </span>
                          <div className="flex items-center gap-3 mt-1.5">
                            <Badge className={`px-2 py-0.5 rounded-full text-[10px] font-bold border-none uppercase ${tagBg}`}>
                              {task.tag}
                            </Badge>
                            <span className={`flex items-center gap-0.5 text-xs font-semibold ${priorityColor}`}>
                              <PriorityIcon className="w-3.5 h-3.5" />
                              {task.priority} Priority
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right metadata */}
                      <div className="flex items-center gap-6">
                        <div className="hidden sm:flex flex-col items-end">
                          <span className="text-xs font-medium text-muted-foreground">{task.status}</span>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-xs font-bold text-foreground">{task.due}</span>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

          </div>
        </main>
      </div>

      {/* Old Create Campaign Dialog removed in favor of detailed task creator */}

      <Dialog open={selectedTask !== null} onOpenChange={(open) => { if(!open) setSelectedTask(null) }}>
        {selectedTask && (
          <DialogContent className="bg-card border border-border w-full max-w-none sm:max-w-none rounded-xl p-0 text-foreground shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <form onSubmit={(e) => { e.preventDefault(); handleSaveDetailChanges(); }} className="flex flex-col flex-1 overflow-hidden">
              
              {/* Header */}
              <header className="flex items-center justify-between p-6 border-b border-border bg-muted/20 shrink-0">
                <div className="flex-1 mr-8">
                  <Input 
                    value={detailTitle}
                    onChange={(e) => setDetailTitle(e.target.value)}
                    placeholder="Enter task title..." 
                    className="w-full bg-transparent border-none p-0 focus:ring-0 focus-visible:ring-0 font-bold text-xl md:text-2xl text-foreground placeholder:text-muted-foreground/40 shadow-none rounded-none h-auto"
                    required
                  />
                </div>
              </header>

            {/* Body (Scrollable container) */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                
                {/* Left Column - Description & Subtasks */}
                <div className="md:col-span-8 flex flex-col gap-6">
                  
                  {/* Description */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-semibold text-foreground flex items-center gap-2">
                      <AlignLeft className="w-4 h-4 text-muted-foreground" />
                      Description
                    </label>
                    <textarea 
                      value={detailDescription}
                      onChange={(e) => setDetailDescription(e.target.value)}
                      placeholder="Add detailed task description, links, and context here..." 
                      className="w-full rounded-lg border border-border bg-background/50 p-4 text-sm text-foreground placeholder:text-muted-foreground/40 focus:border-primary focus:ring-1 focus:ring-primary transition-colors resize-y min-h-[140px] outline-none"
                      rows={5}
                    />
                  </div>

                  {/* Subtasks */}
                  <div className="flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-semibold text-foreground flex items-center gap-2">
                        <CheckSquare className="w-4 h-4 text-muted-foreground" />
                        Subtasks
                      </h4>
                      <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                        {completedSubtasksCount} / {totalSubtasksCount} Completed
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-emerald-500 transition-all duration-300"
                        style={{ width: `${subtaskProgressPercent}%` }}
                      ></div>
                    </div>

                    {/* Subtask Items */}
                    <div className="flex flex-col gap-1.5 mt-2 max-h-60 overflow-y-auto pr-1">
                      {detailSubtasks.map(sub => (
                        <div 
                          key={sub.id} 
                          className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/40 group transition-colors"
                        >
                          <div className="flex items-center gap-3 flex-1">
                            <div 
                              className={`w-4 h-4 rounded border border-border flex items-center justify-center cursor-pointer transition-all ${
                                sub.completed ? "bg-emerald-500 border-emerald-500 text-white" : "bg-background hover:border-emerald-500"
                              }`}
                              onClick={() => handleToggleSubtaskDetail(sub.id)}
                            >
                              {sub.completed && <Check className="w-3 h-3 stroke-[3px]" />}
                            </div>
                            <span className={`text-xs select-none cursor-pointer ${
                              sub.completed ? "line-through text-muted-foreground" : "text-foreground"
                            }`} onClick={() => handleToggleSubtaskDetail(sub.id)}>
                              {sub.title}
                            </span>
                          </div>
                          
                          <button 
                            type="button"
                            onClick={() => handleDeleteSubtaskDetail(sub.id)}
                            className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-red-500 p-1 rounded transition-opacity"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}

                      {/* Add new subtask row */}
                      <div className="flex items-center gap-3 p-2 border-t border-dashed border-border mt-1">
                        <Plus className="w-4 h-4 text-muted-foreground" />
                        <input 
                          value={newSubtaskTitle}
                          onChange={(e) => setNewSubtaskTitle(e.target.value)}
                          onKeyDown={handleAddSubtaskDetail}
                          placeholder="Add new subtask... (Press Enter)" 
                          className="flex-1 bg-transparent border-none p-0 focus:ring-0 text-xs text-foreground placeholder:text-muted-foreground/50 outline-none"
                        />
                      </div>
                    </div>

                  </div>

                </div>

                {/* Right Column - Meta Sidebar */}
                <div className="md:col-span-4 flex flex-col gap-5 border-l border-border/10 pl-0 md:pl-6">
                  
                  {/* Category Dropdown */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Category</label>
                    <Select value={detailTag} onValueChange={setDetailTag}>
                      <SelectTrigger className="w-full h-9 text-xs bg-background border-border text-foreground">
                        <SelectValue placeholder="Select Category" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border">
                        <SelectItem value="Brand Deal">Brand Deal</SelectItem>
                        <SelectItem value="Content">Content</SelectItem>
                        <SelectItem value="Admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Status Dropdown */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Status</label>
                    <Select value={detailStatus} onValueChange={setDetailStatus}>
                      <SelectTrigger className="w-full h-9 text-xs bg-background border-border text-foreground">
                        <SelectValue placeholder="Select Status" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border">
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="In Progress">In Progress</SelectItem>
                        <SelectItem value="Completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Priority Dropdown */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Priority</label>
                    <Select value={detailPriority} onValueChange={setDetailPriority}>
                      <SelectTrigger className="w-full h-9 text-xs bg-background border-border text-foreground">
                        <SelectValue placeholder="Select Priority" />
                      </SelectTrigger>
                      <SelectContent className="bg-popover border-border">
                        <SelectItem value="High">High</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="Low">Low</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Due Date Picker */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Due Date
                    </label>
                    <input 
                      type="date"
                      value={detailDueDate}
                      onChange={(e) => setDetailDueDate(e.target.value)}
                      onClick={(e) => {
                        try {
                          e.currentTarget.showPicker();
                        } catch (err) {
                          console.error("showPicker not supported", err);
                        }
                      }}
                      className="w-full h-9 bg-background border border-border rounded-lg px-3 text-xs text-foreground focus:outline-none focus:border-primary cursor-pointer"
                    />
                  </div>

                  {/* Tags Manager */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      Tags
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {detailTags.map(tag => (
                        <Badge key={tag} className="bg-secondary/15 text-secondary hover:bg-secondary/25 text-[10px] font-bold px-2 py-0.5 rounded-full border-none flex items-center gap-1 select-none">
                          {tag}
                          <button 
                            type="button"
                            onClick={() => handleRemoveTagDetail(tag)} 
                            className="hover:text-foreground text-muted-foreground transition-colors ml-0.5 focus:outline-none"
                          >
                            <X className="w-2.5 h-2.5" />
                          </button>
                        </Badge>
                      ))}

                      {/* Add Tag Input toggle */}
                      {isAddingTag ? (
                        <div className="flex items-center gap-1 bg-background border border-border rounded-lg pl-2 pr-1 py-0.5">
                          <input 
                            value={newTagTitle}
                            onChange={(e) => setNewTagTitle(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === "Enter") {
                                e.preventDefault()
                                handleAddTagDetail()
                              } else if (e.key === "Escape") {
                                setIsAddingTag(false)
                              }
                            }}
                            placeholder="Tag name..."
                            className="bg-transparent border-none p-0 focus:ring-0 text-[10px] text-foreground w-16 outline-none"
                            autoFocus
                          />
                          <button type="button" onClick={handleAddTagDetail} className="text-emerald-500 hover:text-emerald-600">
                            <Check className="w-3 h-3" />
                          </button>
                          <button type="button" onClick={() => setIsAddingTag(false)} className="text-red-500 hover:text-red-600">
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <button 
                          type="button"
                          onClick={() => setIsAddingTag(true)}
                          className="inline-flex items-center justify-center w-6 h-6 rounded-full border border-dashed border-border text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-all"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>

                </div>

              </div>
            </div>

            {/* Footer Actions */}
            <footer className="flex items-center justify-between p-6 border-t border-border bg-muted/20 shrink-0">
              {selectedTask.isCreate ? (
                <div></div>
              ) : (
                <Button 
                  type="button" 
                  variant="destructive"
                  onClick={handleDeleteTask}
                  className="text-xs font-semibold h-8 rounded-lg flex items-center gap-1.5"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete Task
                </Button>
              )}
              <div className="flex items-center gap-3">
                <Button 
                  type="button" 
                  variant="ghost" 
                  onClick={() => setSelectedTask(null)}
                  className="text-xs font-medium px-4 h-8 text-foreground"
                >
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="bg-primary text-primary-foreground hover:bg-primary/95 px-5 h-8 text-xs font-semibold hover:scale-[1.02] active:scale-[0.98] transition-transform"
                >
                  {selectedTask.isCreate ? "Create Task" : "Save Changes"}
                </Button>
              </div>
            </footer>
          </form>

        </DialogContent>
      )}
    </Dialog>

    </div>
  )
}

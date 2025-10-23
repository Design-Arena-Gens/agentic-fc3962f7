import { useState } from 'react'
import { Bot, MessageSquare, Settings, Plus, Zap, Clock, CheckCircle2, AlertCircle } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import './App.css'

interface Agent {
  id: string
  name: string
  type: string
  status: 'active' | 'idle' | 'error'
  description: string
  tasksCompleted: number
  lastActive: string
}

interface Task {
  id: string
  agentId: string
  title: string
  status: 'pending' | 'running' | 'completed' | 'failed'
  createdAt: string
}

function App() {
  const [agents, setAgents] = useState<Agent[]>([
    {
      id: '1',
      name: 'Research Assistant',
      type: 'Research',
      status: 'active',
      description: 'Analyzes data and provides insights',
      tasksCompleted: 24,
      lastActive: '2 min ago'
    },
    {
      id: '2',
      name: 'Code Helper',
      type: 'Development',
      status: 'idle',
      description: 'Assists with coding tasks and debugging',
      tasksCompleted: 18,
      lastActive: '15 min ago'
    },
    {
      id: '3',
      name: 'Content Creator',
      type: 'Creative',
      status: 'active',
      description: 'Generates creative content and ideas',
      tasksCompleted: 31,
      lastActive: '1 min ago'
    }
  ])

  const [tasks, setTasks] = useState<Task[]>([
    {
      id: '1',
      agentId: '1',
      title: 'Analyze market trends for Q4',
      status: 'running',
      createdAt: '10:30 AM'
    },
    {
      id: '2',
      agentId: '3',
      title: 'Generate blog post ideas',
      status: 'completed',
      createdAt: '9:15 AM'
    },
    {
      id: '3',
      agentId: '2',
      title: 'Review code for bugs',
      status: 'pending',
      createdAt: '11:00 AM'
    }
  ])

  const [newAgentName, setNewAgentName] = useState('')
  const [newAgentType, setNewAgentType] = useState('Research')
  const [newAgentDescription, setNewAgentDescription] = useState('')
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskAgent, setNewTaskAgent] = useState('')
  const [isCreateAgentOpen, setIsCreateAgentOpen] = useState(false)
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
      case 'running':
        return 'bg-green-500'
      case 'idle':
      case 'pending':
        return 'bg-yellow-500'
      case 'error':
      case 'failed':
        return 'bg-red-500'
      case 'completed':
        return 'bg-blue-500'
      default:
        return 'bg-gray-500'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running':
        return <Zap className="w-4 h-4" />
      case 'completed':
        return <CheckCircle2 className="w-4 h-4" />
      case 'failed':
      case 'error':
        return <AlertCircle className="w-4 h-4" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const handleCreateAgent = () => {
    if (newAgentName && newAgentDescription) {
      const newAgent: Agent = {
        id: String(agents.length + 1),
        name: newAgentName,
        type: newAgentType,
        status: 'idle',
        description: newAgentDescription,
        tasksCompleted: 0,
        lastActive: 'Just now'
      }
      setAgents([...agents, newAgent])
      setNewAgentName('')
      setNewAgentDescription('')
      setIsCreateAgentOpen(false)
    }
  }

  const handleCreateTask = () => {
    if (newTaskTitle && newTaskAgent) {
      const newTask: Task = {
        id: String(tasks.length + 1),
        agentId: newTaskAgent,
        title: newTaskTitle,
        status: 'pending',
        createdAt: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      }
      setTasks([...tasks, newTask])
      setNewTaskTitle('')
      setNewTaskAgent('')
      setIsCreateTaskOpen(false)
    }
  }

  const handleDeleteAgent = (id: string) => {
    setAgents(agents.filter(agent => agent.id !== id))
    setTasks(tasks.filter(task => task.agentId !== id))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-md mx-auto bg-white shadow-2xl min-h-screen">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-8 rounded-b-3xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="bg-white bg-opacity-20 p-3 rounded-2xl backdrop-blur-sm">
                <Bot className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-2xl font-bold">AI Agents</h1>
                <p className="text-sm text-blue-100">Manage your assistants</p>
              </div>
            </div>
            <Button variant="ghost" size="icon" className="text-white hover:bg-white hover:bg-opacity-20">
              <Settings className="w-6 h-6" />
            </Button>
          </div>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-4">
              <p className="text-3xl font-bold">{agents.length}</p>
              <p className="text-xs text-blue-100 mt-1">Agents</p>
            </div>
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-4">
              <p className="text-3xl font-bold">{tasks.length}</p>
              <p className="text-xs text-blue-100 mt-1">Tasks</p>
            </div>
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-4">
              <p className="text-3xl font-bold">{agents.filter(a => a.status === 'active').length}</p>
              <p className="text-xs text-blue-100 mt-1">Active</p>
            </div>
          </div>
        </div>

        <div className="px-4 py-6">
          <Tabs defaultValue="agents" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="agents" className="flex items-center gap-2">
                <Bot className="w-4 h-4" />
                Agents
              </TabsTrigger>
              <TabsTrigger value="tasks" className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Tasks
              </TabsTrigger>
            </TabsList>

            <TabsContent value="agents" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-slate-800">Your Agents</h2>
                <Dialog open={isCreateAgentOpen} onOpenChange={setIsCreateAgentOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                      <Plus className="w-4 h-4 mr-1" />
                      New Agent
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Create New Agent</DialogTitle>
                      <DialogDescription>
                        Set up a new AI agent to help with your tasks
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="agent-name">Agent Name</Label>
                        <Input
                          id="agent-name"
                          placeholder="e.g., Research Assistant"
                          value={newAgentName}
                          onChange={(e) => setNewAgentName(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="agent-type">Type</Label>
                        <Select value={newAgentType} onValueChange={setNewAgentType}>
                          <SelectTrigger id="agent-type">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Research">Research</SelectItem>
                            <SelectItem value="Development">Development</SelectItem>
                            <SelectItem value="Creative">Creative</SelectItem>
                            <SelectItem value="Analytics">Analytics</SelectItem>
                            <SelectItem value="Support">Support</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="agent-description">Description</Label>
                        <Textarea
                          id="agent-description"
                          placeholder="What does this agent do?"
                          value={newAgentDescription}
                          onChange={(e) => setNewAgentDescription(e.target.value)}
                          rows={3}
                        />
                      </div>
                      <Button 
                        onClick={handleCreateAgent} 
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      >
                        Create Agent
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <ScrollArea className="h-96">
                <div className="space-y-3">
                  {agents.map((agent) => (
                    <Card key={agent.id} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <Avatar className="bg-gradient-to-br from-blue-500 to-purple-500">
                              <AvatarFallback className="bg-transparent text-white font-semibold">
                                {agent.name.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <CardTitle className="text-base">{agent.name}</CardTitle>
                              <CardDescription className="text-xs">{agent.type}</CardDescription>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className={`w-2 h-2 rounded-full ${getStatusColor(agent.status)} animate-pulse`} />
                            <Badge variant="secondary" className="text-xs capitalize">
                              {agent.status}
                            </Badge>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <p className="text-sm text-slate-600">{agent.description}</p>
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span className="flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" />
                            {agent.tasksCompleted} tasks
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {agent.lastActive}
                          </span>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="flex-1">
                            <MessageSquare className="w-3 h-3 mr-1" />
                            Chat
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline" 
                            className="text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() => handleDeleteAgent(agent.id)}
                          >
                            Delete
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>

            <TabsContent value="tasks" className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-slate-800">Active Tasks</h2>
                <Dialog open={isCreateTaskOpen} onOpenChange={setIsCreateTaskOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                      <Plus className="w-4 h-4 mr-1" />
                      New Task
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Create New Task</DialogTitle>
                      <DialogDescription>
                        Assign a task to one of your agents
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                      <div className="space-y-2">
                        <Label htmlFor="task-title">Task Title</Label>
                        <Input
                          id="task-title"
                          placeholder="e.g., Analyze customer feedback"
                          value={newTaskTitle}
                          onChange={(e) => setNewTaskTitle(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="task-agent">Assign to Agent</Label>
                        <Select value={newTaskAgent} onValueChange={setNewTaskAgent}>
                          <SelectTrigger id="task-agent">
                            <SelectValue placeholder="Select an agent" />
                          </SelectTrigger>
                          <SelectContent>
                            {agents.map((agent) => (
                              <SelectItem key={agent.id} value={agent.id}>
                                {agent.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      <Button 
                        onClick={handleCreateTask} 
                        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                      >
                        Create Task
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              <ScrollArea className="h-96">
                <div className="space-y-3">
                  {tasks.map((task) => {
                    const agent = agents.find(a => a.id === task.agentId)
                    return (
                      <Card key={task.id} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                        <CardContent className="pt-6">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h3 className="font-semibold text-sm mb-1">{task.title}</h3>
                              <p className="text-xs text-slate-500">
                                Assigned to {agent?.name || 'Unknown Agent'}
                              </p>
                            </div>
                            <Badge 
                              variant="secondary" 
                              className={`${getStatusColor(task.status)} text-white text-xs flex items-center gap-1`}
                            >
                              {getStatusIcon(task.status)}
                              {task.status}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between text-xs text-slate-500">
                            <span className="flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              {task.createdAt}
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}

export default App

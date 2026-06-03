"use client"

import { useState, useMemo } from "react"
import {
  LayoutDashboard,
  Users,
  Settings,
  Search,
  Plus,
  Phone,
  Calendar,
  LogOut,
  ChevronRight,
  CreditCard,
  MessageCircle,
  Clock,
  CheckCircle2,
  AlertCircle,
  XCircle,
  TrendingUp,
  Activity
} from "lucide-react"

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

// Sample member data
const initialMembers = [
  { id: 1, name: "Sarah Johnson", phone: "(555) 234-5678", joinDate: "2023-01-15", plan: "1 Year", accessDays: "All Days", status: "active", paid: "$1,200", pending: "$0", endDate: "2024-01-15" },
  { id: 2, name: "Michael Chen", phone: "(555) 345-6789", joinDate: "2024-02-01", plan: "3 Months", accessDays: "Mon-Wed-Fri", status: "due", paid: "$150", pending: "$150", endDate: "2024-05-01" },
  { id: 3, name: "Emily Rodriguez", phone: "(555) 456-7890", joinDate: "2023-11-20", plan: "1 Month", accessDays: "All Days", status: "overdue", paid: "$0", pending: "$100", endDate: "2023-12-20" },
  { id: 4, name: "David Kim", phone: "(555) 567-8901", joinDate: "2024-03-10", plan: "6 Months", accessDays: "Tue-Thu-Sat", status: "active", paid: "$500", pending: "$0", endDate: "2024-09-10" },
  { id: 5, name: "Jessica Williams", phone: "(555) 678-9012", joinDate: "2024-01-05", plan: "1 Month", accessDays: "All Days", status: "overdue", paid: "$0", pending: "$100", endDate: "2024-02-05" },
  { id: 6, name: "James Brown", phone: "(555) 789-0123", joinDate: "2024-02-28", plan: "1 Year", accessDays: "All Days", status: "active", paid: "$1,100", pending: "$100", endDate: "2025-02-28" },
  { id: 7, name: "Amanda Taylor", phone: "(555) 890-1234", joinDate: "2024-03-01", plan: "3 Months", accessDays: "Mon-Wed-Fri", status: "due", paid: "$200", pending: "$100", endDate: "2024-06-01" },
  { id: 8, name: "Robert Martinez", phone: "(555) 901-2345", joinDate: "2023-12-15", plan: "6 Months", accessDays: "All Days", status: "active", paid: "$600", pending: "$0", endDate: "2024-06-15" },
]

// Mock Chart Data
const revenueData = [
  { name: 'Jan', value: 4000 },
  { name: 'Feb', value: 3000 },
  { name: 'Mar', value: 5000 },
  { name: 'Apr', value: 4500 },
  { name: 'May', value: 6000 },
  { name: 'Jun', value: 5500 },
]

const peakHoursData = [
  { hour: '6am', checkins: 45 },
  { hour: '8am', checkins: 80 },
  { hour: '10am', checkins: 35 },
  { hour: '12pm', checkins: 50 },
  { hour: '2pm', checkins: 30 },
  { hour: '4pm', checkins: 70 },
  { hour: '6pm', checkins: 110 },
  { hour: '8pm', checkins: 60 },
]

type Member = typeof initialMembers[0]
type MemberStatus = "active" | "due" | "overdue"
type FilterType = "all" | MemberStatus

const statusConfig = {
  active: {
    label: "Active & Paid",
    icon: CheckCircle2,
    badgeClass: "bg-green-100 text-green-700 border-green-200",
    dotClass: "bg-green-500",
  },
  due: {
    label: "Due Soon",
    icon: AlertCircle,
    badgeClass: "bg-yellow-100 text-yellow-700 border-yellow-200",
    dotClass: "bg-yellow-500",
  },
  overdue: {
    label: "Overdue / Unpaid",
    icon: XCircle,
    badgeClass: "bg-red-100 text-red-700 border-red-200",
    dotClass: "bg-red-500",
  },
}

interface AdminDashboardProps {
  onReturn?: () => void;
}

export function AdminDashboard({ onReturn }: AdminDashboardProps = {}) {
  const [members, setMembers] = useState(initialMembers)
  const [searchQuery, setSearchQuery] = useState("")
  const [activeFilter, setActiveFilter] = useState<FilterType>("all")
  const [activeNav, setActiveNav] = useState("dashboard")
  const [selectedMember, setSelectedMember] = useState<Member | null>(null)
  
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false)
  const [newMember, setNewMember] = useState({ name: "", phone: "", plan: "1 Month", startDate: "" })

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMember.name || !newMember.phone || !newMember.startDate) return
    const member: Member = {
      id: Date.now(),
      name: newMember.name,
      phone: newMember.phone,
      joinDate: newMember.startDate,
      plan: newMember.plan,
      accessDays: "All Days",
      status: "active",
      paid: "$0",
      pending: "$0",
      endDate: newMember.startDate,
    }
    setMembers([member, ...members])
    setIsAddMemberOpen(false)
    setNewMember({ name: "", phone: "", plan: "1 Month", startDate: "" })
  }

  const filteredMembers = useMemo(() => {
    let result = members
    if (activeFilter !== "all") {
      result = result.filter(m => m.status === activeFilter)
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (member) =>
          member.name.toLowerCase().includes(q) ||
          member.phone.includes(q)
      )
    }
    return result
  }, [members, searchQuery, activeFilter])

  const stats = useMemo(() => ({
    total: members.length,
    active: members.filter((m) => m.status === "active").length,
    due: members.filter((m) => m.status === "due").length,
    overdue: members.filter((m) => m.status === "overdue").length,
  }), [members])

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shadow-sm z-10 shrink-0">
        <div className="h-20 flex items-center px-6 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-emerald-600 rounded flex items-center justify-center text-white font-bold text-xs uppercase tracking-wider">
              FRG
            </div>
            <span className="font-bold text-lg tracking-tight">Forge Admin</span>
          </div>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1">
          <p className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">Menu</p>
          {[
            { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
            { id: "members", label: "Members", icon: Users },
            { id: "settings", label: "Settings", icon: Settings },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveNav(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all ${
                activeNav === item.id
                  ? "bg-emerald-50 text-emerald-700 shadow-sm"
                  : "text-slate-500 hover:text-emerald-600 hover:bg-slate-50"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <button 
            onClick={onReturn} 
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-slate-500 hover:text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Return to Website
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Header */}
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between shrink-0 shadow-sm z-0">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900 tracking-tight">
              {activeNav === 'dashboard' && "Analytics & Insights"}
              {activeNav === 'members' && "Member Roster"}
              {activeNav === 'settings' && "Gym Settings"}
            </h1>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
            {new Date().toLocaleDateString("en-US", { weekday: 'long', month: 'long', day: 'numeric' })}
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-auto p-8">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {activeNav === 'dashboard' && (
              <div className="space-y-6">
                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between h-32">
                    <p className="text-sm font-semibold text-slate-500">Daily Revenue</p>
                    <div className="flex items-end justify-between">
                      <p className="text-3xl font-bold text-slate-900">1,450 <span className="text-lg font-medium text-slate-400">MAD</span></p>
                      <div className="flex items-center gap-1 text-sm font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                        <TrendingUp className="w-3 h-3" /> +12%
                      </div>
                    </div>
                  </div>

                  <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between h-32">
                    <p className="text-sm font-semibold text-slate-500">Total Check-ins Today</p>
                    <div className="space-y-2">
                      <div className="flex items-end justify-between">
                        <p className="text-3xl font-bold text-slate-900">103</p>
                        <Activity className="w-5 h-5 text-emerald-500 mb-1" />
                      </div>
                      <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 w-[70%]"></div>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between h-32 border-l-4 border-l-red-500">
                    <p className="text-sm font-semibold text-slate-500">Overdue Payments</p>
                    <div className="flex items-end justify-between">
                      <p className="text-3xl font-bold text-red-600">{stats.overdue}</p>
                      <XCircle className="w-6 h-6 text-red-500 mb-1 opacity-20" />
                    </div>
                  </div>

                  <div className="p-6 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col justify-between h-32 border-l-4 border-l-yellow-400">
                    <p className="text-sm font-semibold text-slate-500">Payments Due Soon</p>
                    <div className="flex items-end justify-between">
                      <p className="text-3xl font-bold text-yellow-600">{stats.due}</p>
                      <AlertCircle className="w-6 h-6 text-yellow-500 mb-1 opacity-20" />
                    </div>
                  </div>
                </div>

                {/* Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Monthly Revenue Chart */}
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-96 flex flex-col">
                    <h3 className="text-lg font-bold text-slate-900 mb-6">Monthly Revenue</h3>
                    <div className="flex-1 w-full min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={revenueData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                          <defs>
                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                          <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dx={-10} tickFormatter={(val) => `$${val}`} />
                          <Tooltip 
                            contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            itemStyle={{ color: '#0f172a', fontWeight: 600 }}
                          />
                          <Area type="monotone" dataKey="value" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Peak Hours Chart */}
                  <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm h-96 flex flex-col">
                    <h3 className="text-lg font-bold text-slate-900 mb-6">Peak Hours Today</h3>
                    <div className="flex-1 w-full min-h-0">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={peakHoursData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="hour" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dy={10} />
                          <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} dx={-10} />
                          <Tooltip 
                            cursor={{fill: '#f8fafc'}}
                            contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            itemStyle={{ color: '#0f172a', fontWeight: 600 }}
                          />
                          <Bar dataKey="checkins" fill="#10b981" radius={[4, 4, 0, 0]} barSize={32} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeNav === 'members' && (
              <div className="space-y-6">
                {/* Smart Filters, Search & Add Member */}
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col xl:flex-row gap-4 items-center justify-between">
                  <div className="relative flex-1 w-full xl:max-w-md">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Fast Check-in: Search by name or phone..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all bg-slate-50"
                    />
                  </div>

                  <div className="flex flex-col md:flex-row items-center gap-4 w-full xl:w-auto">
                    <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg w-full md:w-auto overflow-x-auto">
                      {[
                        { id: "all", label: "All Members" },
                        { id: "active", label: "Paid", dot: "bg-green-500" },
                        { id: "due", label: "Due Soon", dot: "bg-yellow-500" },
                        { id: "overdue", label: "Overdue", dot: "bg-red-500" },
                      ].map((filter) => (
                        <button
                          key={filter.id}
                          onClick={() => setActiveFilter(filter.id as FilterType)}
                          className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${
                            activeFilter === filter.id
                              ? "bg-white text-slate-900 shadow-sm"
                              : "text-slate-500 hover:text-slate-700"
                          }`}
                        >
                          {filter.dot && <span className={`w-2 h-2 rounded-full ${filter.dot}`} />}
                          {filter.label}
                        </button>
                      ))}
                    </div>

                    <Dialog open={isAddMemberOpen} onOpenChange={setIsAddMemberOpen}>
                      <DialogTrigger asChild>
                        <button className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-lg text-sm font-semibold shadow-sm hover:bg-emerald-700 transition-colors shrink-0 w-full md:w-auto justify-center">
                          <Plus className="w-4 h-4" />
                          Add Member
                        </button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px] bg-white border-slate-200">
                        <DialogHeader>
                          <DialogTitle className="text-xl font-bold text-slate-900">Add New Member</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleAddMember} className="space-y-6 pt-4">
                          <div className="space-y-4">
                            <div>
                              <label className="text-sm font-semibold text-slate-700 block mb-1.5">Full Name</label>
                              <input 
                                type="text" 
                                required
                                value={newMember.name}
                                onChange={e => setNewMember({...newMember, name: e.target.value})}
                                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-slate-900"
                                placeholder="e.g. John Doe"
                              />
                            </div>
                            <div>
                              <label className="text-sm font-semibold text-slate-700 block mb-1.5">Phone Number</label>
                              <input 
                                type="tel" 
                                required
                                value={newMember.phone}
                                onChange={e => setNewMember({...newMember, phone: e.target.value})}
                                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-slate-900"
                                placeholder="(555) 000-0000"
                              />
                            </div>
                            <div>
                              <label className="text-sm font-semibold text-slate-700 block mb-1.5">Subscription Plan</label>
                              <select 
                                value={newMember.plan}
                                onChange={e => setNewMember({...newMember, plan: e.target.value})}
                                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-slate-900"
                              >
                                <option>1 Month</option>
                                <option>3 Months</option>
                                <option>6 Months</option>
                                <option>1 Year</option>
                              </select>
                            </div>
                            <div>
                              <label className="text-sm font-semibold text-slate-700 block mb-1.5">Start Date</label>
                              <input 
                                type="date" 
                                required
                                value={newMember.startDate}
                                onChange={e => setNewMember({...newMember, startDate: e.target.value})}
                                className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-slate-900"
                              />
                            </div>
                          </div>
                          <button type="submit" className="w-full bg-emerald-600 text-white font-semibold py-2.5 rounded-md hover:bg-emerald-700 transition-colors">
                            Save Member
                          </button>
                        </form>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>

                {/* Data Table */}
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-slate-200 bg-slate-50/50">
                          <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Member</th>
                          <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Join Date</th>
                          <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Plan</th>
                          <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Access Days</th>
                          <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredMembers.map((member) => {
                          const statusObj = statusConfig[member.status as MemberStatus]
                          
                          return (
                            <tr 
                              key={member.id} 
                              onClick={() => setSelectedMember(member)}
                              className="hover:bg-slate-50 transition-colors cursor-pointer group"
                            >
                              <td className="px-6 py-4">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-sm font-semibold text-slate-600 border border-slate-200">
                                    {member.name.split(" ").map(n => n[0]).join("")}
                                  </div>
                                  <div>
                                    <p className="font-semibold text-slate-900 text-sm">{member.name}</p>
                                    <p className="text-xs text-slate-500 mt-0.5">{member.phone}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 text-sm text-slate-600">
                                {new Date(member.joinDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                              </td>
                              <td className="px-6 py-4 text-sm text-slate-600 font-medium">
                                {member.plan}
                              </td>
                              <td className="px-6 py-4 text-sm text-slate-500">
                                {member.accessDays}
                              </td>
                              <td className="px-6 py-4">
                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${statusObj.badgeClass}`}>
                                  <span className={`w-1.5 h-1.5 rounded-full ${statusObj.dotClass}`} />
                                  {statusObj.label}
                                </span>
                              </td>
                              <td className="px-6 py-4 text-right">
                                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-600 inline-block transition-colors" />
                              </td>
                            </tr>
                          )
                        })}
                        {filteredMembers.length === 0 && (
                          <tr>
                            <td colSpan={6} className="px-6 py-12 text-center text-slate-500">
                              <p className="text-sm">No members found matching your filters.</p>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {activeNav === 'settings' && (
              <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-sm max-w-2xl">
                <h2 className="text-xl font-bold text-slate-900 mb-6">Gym Settings</h2>
                <div className="space-y-6">
                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-1.5">Gym Name</label>
                    <input 
                      type="text" 
                      defaultValue="Forge Gym"
                      className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-slate-900"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-1.5">Default Currency</label>
                    <select 
                      defaultValue="USD"
                      className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-slate-900"
                    >
                      <option value="USD">USD ($)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="GBP">GBP (£)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-slate-700 block mb-1.5">Timezone</label>
                    <select 
                      defaultValue="EST"
                      className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white text-slate-900"
                    >
                      <option value="EST">Eastern Time (EST)</option>
                      <option value="PST">Pacific Time (PST)</option>
                      <option value="UTC">UTC</option>
                    </select>
                  </div>
                  <button className="bg-emerald-600 text-white font-semibold py-2.5 px-6 rounded-md hover:bg-emerald-700 transition-colors">
                    Save Settings
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>

      {/* Member Details Panel (Dialog/Modal acting as a panel) */}
      <Dialog open={!!selectedMember} onOpenChange={(open) => !open && setSelectedMember(null)}>
        {selectedMember && (
          <DialogContent className="sm:max-w-[500px] p-0 bg-white border-slate-200 text-slate-900 shadow-2xl rounded-xl overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-100 p-8 flex flex-col items-center text-center relative">
              <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-2xl font-bold text-slate-700 border-2 border-slate-200 shadow-sm mb-4">
                {selectedMember.name.split(" ").map(n => n[0]).join("")}
              </div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{selectedMember.name}</h2>
              <div className="flex items-center justify-center gap-2 text-sm text-slate-500 mt-2">
                <Phone className="w-4 h-4" />
                {selectedMember.phone}
              </div>
            </div>
            
            <div className="p-8 space-y-8">
              {/* Status & Subscription */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</p>
                  <div className="mt-1">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${statusConfig[selectedMember.status as MemberStatus].badgeClass}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${statusConfig[selectedMember.status as MemberStatus].dotClass}`} />
                      {statusConfig[selectedMember.status as MemberStatus].label}
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Plan</p>
                  <p className="text-sm font-semibold text-slate-900 mt-1">{selectedMember.plan}</p>
                </div>
              </div>

              {/* Financials */}
              <div className="bg-slate-50 rounded-lg p-4 border border-slate-100 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-slate-500">Amount Paid</p>
                  <p className="text-lg font-bold text-slate-900">{selectedMember.paid}</p>
                </div>
                <div className="h-8 w-px bg-slate-200"></div>
                <div className="text-right">
                  <p className="text-xs font-medium text-slate-500">Pending</p>
                  <p className={`text-lg font-bold ${selectedMember.pending !== "$0" ? "text-red-600" : "text-emerald-600"}`}>
                    {selectedMember.pending}
                  </p>
                </div>
              </div>

              {/* History */}
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-slate-900 border-b border-slate-100 pb-2">Timeline</h3>
                <div className="space-y-3">
                  <div className="flex gap-3 text-sm">
                    <Clock className="w-5 h-5 text-slate-400 shrink-0" />
                    <div>
                      <p className="text-slate-900 font-medium">Joined Gym</p>
                      <p className="text-slate-500 text-xs mt-0.5">{new Date(selectedMember.joinDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
                    </div>
                  </div>
                  <div className="flex gap-3 text-sm">
                    <Calendar className="w-5 h-5 text-slate-400 shrink-0" />
                    <div>
                      <p className="text-slate-900 font-medium">Subscription Ends</p>
                      <p className="text-slate-500 text-xs mt-0.5">{new Date(selectedMember.endDate).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <button className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow-sm hover:bg-emerald-700 transition-colors">
                  <CreditCard className="w-4 h-4" />
                  Renew Plan
                </button>
                <button className="flex items-center justify-center gap-2 bg-[#25D366] text-white px-4 py-2.5 rounded-lg text-sm font-semibold shadow-sm hover:bg-[#20bd5a] transition-colors">
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </button>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </div>
  )
}

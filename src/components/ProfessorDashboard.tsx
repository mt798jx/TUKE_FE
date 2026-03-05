import React from 'react';
import { 
  Users, 
  BookOpen, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Activity, 
  GitBranch,
  Target,
  Calendar,
  Award,
  Bell,
  ArrowRight,
  FileText,
  BarChart3
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface ProfessorDashboardProps {
  onNavigate: (view: 'students' | 'exams' | 'grades' | 'questions') => void;
}

export default function ProfessorDashboard({ onNavigate }: ProfessorDashboardProps) {
  // Mock data pre grafy
  const weeklyActivityData = [
    { day: 'Mon', submissions: 12, logins: 45 },
    { day: 'Tue', submissions: 19, logins: 52 },
    { day: 'Wed', submissions: 15, logins: 48 },
    { day: 'Thu', submissions: 28, logins: 61 },
    { day: 'Fri', submissions: 22, logins: 38 },
    { day: 'Sat', submissions: 8, logins: 15 },
    { day: 'Sun', submissions: 5, logins: 12 },
  ];

  const examCompletionData = [
    { name: 'IPC', completed: 12, inProgress: 3, notStarted: 1 },
    { name: 'CopyMaster', completed: 9, inProgress: 5, notStarted: 2 },
    { name: 'Classic', completed: 8, inProgress: 6, notStarted: 2 },
  ];

  const gradeDistributionData = [
    { grade: 'A (90-100%)', count: 4, color: '#22c55e' },
    { grade: 'B (80-89%)', count: 6, color: '#84cc16' },
    { grade: 'C (70-79%)', count: 3, color: '#eab308' },
    { grade: 'D (60-69%)', count: 2, color: '#f97316' },
    { grade: 'F (<60%)', count: 1, color: '#ef4444' },
  ];

  const recentActivities = [
    { id: 1, student: 'Ján Novák', action: 'submitted IPC project', time: '5 min ago', type: 'submission' },
    { id: 2, student: 'Mária Kováčová', action: 'completed Classic exam', time: '23 min ago', type: 'completion' },
    { id: 3, student: 'Peter Horváth', action: 'started CopyMaster project', time: '1 hour ago', type: 'start' },
    { id: 4, student: 'Alex Chen', action: 'flagged for review', time: '2 hours ago', type: 'flag' },
    { id: 5, student: 'Emma Schmidt', action: 'updated GitLab token', time: '3 hours ago', type: 'system' },
  ];

  const upcomingDeadlines = [
    { id: 1, exam: 'IPC Project', group: 'Lab Group A', deadline: '2026-02-15', daysLeft: 4, status: 'urgent' },
    { id: 2, exam: 'Classic Exam', group: 'Lab Group B', deadline: '2026-02-18', daysLeft: 7, status: 'warning' },
    { id: 3, exam: 'CopyMaster', group: 'Lab Group C', deadline: '2026-02-25', daysLeft: 14, status: 'normal' },
  ];

  const flaggedStudents = [
    { name: 'Alex Chen', reason: 'Inconsistent understanding', severity: 'high' },
    { name: 'David Kim', reason: 'Missing submissions', severity: 'medium' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6 lg:p-8">
        {/* Welcome Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-1 sm:mb-2">
            Welcome back, Professor! 👋
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Here's what's happening with your Operating Systems course today
          </p>
        </div>

        {/* Key Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="bg-gradient-to-br from-[#E5A712] to-[#D4951A] rounded-xl sm:rounded-2xl p-4 sm:p-6 text-black shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-6 h-6 sm:w-8 sm:h-8" />
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold mb-1">16</p>
            <p className="text-xs sm:text-sm font-bold opacity-80">Total Students</p>
          </div>

          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle2 className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
              <Award className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">8</p>
            <p className="text-xs sm:text-sm text-gray-600 font-bold">Completed All</p>
          </div>

          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <Activity className="w-6 h-6 sm:w-8 sm:h-8 text-orange-600" />
              <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">12</p>
            <p className="text-xs sm:text-sm text-gray-600 font-bold">Active Now</p>
          </div>

          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <AlertTriangle className="w-6 h-6 sm:w-8 sm:h-8 text-amber-600" />
              <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">2</p>
            <p className="text-xs sm:text-sm text-gray-600 font-bold">Needs Attention</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Weekly Activity Chart */}
          <div className="lg:col-span-2 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm">
            <div className="flex items-start sm:items-center justify-between mb-4 sm:mb-6 gap-2 px-0">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900">Weekly Activity</h2>
                <p className="text-xs sm:text-sm text-gray-600">Student logins and exam completions</p>
              </div>
              <BarChart3 className="w-5 h-5 sm:w-6 sm:h-6 text-[#E5A712] flex-shrink-0" />
            </div>
            <div className="-mx-4 sm:mx-0">
              <ResponsiveContainer width="100%" height={250} className="sm:hidden">
                <BarChart data={weeklyActivityData} margin={{ left: 0, right: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" stroke="#6b7280" style={{ fontSize: '10px', fontWeight: 'bold' }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '10px', fontWeight: 'bold' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '2px solid #e5e7eb', 
                      borderRadius: '8px',
                      fontWeight: 'bold',
                      fontSize: '11px'
                    }} 
                  />
                  <Legend wrapperStyle={{ fontSize: '10px', fontWeight: 'bold' }} />
                  <Bar dataKey="submissions" fill="#E5A712" radius={[6, 6, 0, 0]} name="Completed" />
                  <Bar dataKey="logins" fill="#D4951A" radius={[6, 6, 0, 0]} name="Logins" />
                </BarChart>
              </ResponsiveContainer>
              <ResponsiveContainer width="100%" height={300} className="hidden sm:block">
                <BarChart data={weeklyActivityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="day" stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 'bold' }} />
                  <YAxis stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 'bold' }} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '2px solid #e5e7eb', 
                      borderRadius: '12px',
                      fontWeight: 'bold'
                    }} 
                  />
                  <Legend wrapperStyle={{ fontSize: '12px', fontWeight: 'bold' }} />
                  <Bar dataKey="submissions" fill="#E5A712" radius={[8, 8, 0, 0]} name="Exams Completed" />
                  <Bar dataKey="logins" fill="#D4951A" radius={[8, 8, 0, 0]} name="Logins" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Actions - Mobile */}
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm lg:hidden">
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 gap-2 sm:gap-3">
              <button
                onClick={() => onNavigate('students')}
                className="flex flex-col items-center justify-center p-3 sm:p-4 bg-gradient-to-r from-[#E5A712]/10 to-[#D4951A]/10 hover:from-[#E5A712]/20 hover:to-[#D4951A]/20 rounded-lg sm:rounded-xl border-2 border-[#E5A712]/20 transition-all"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#E5A712] to-[#D4951A] rounded-lg flex items-center justify-center mb-2">
                  <Users className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
                </div>
                <p className="text-xs sm:text-sm font-bold text-gray-900 text-center">Manage Students</p>
              </button>

              <button
                onClick={() => onNavigate('exams')}
                className="flex flex-col items-center justify-center p-3 sm:p-4 bg-gray-50 hover:bg-gray-100 rounded-lg sm:rounded-xl border-2 border-gray-200 transition-all"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                  <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600" />
                </div>
                <p className="text-xs sm:text-sm font-bold text-gray-900 text-center">Manage Exams</p>
              </button>

              <button
                onClick={() => onNavigate('grades')}
                className="flex flex-col items-center justify-center p-3 sm:p-4 bg-gray-50 hover:bg-gray-100 rounded-lg sm:rounded-xl border-2 border-gray-200 transition-all"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                  <Target className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                </div>
                <p className="text-xs sm:text-sm font-bold text-gray-900 text-center">View Grades</p>
              </button>

              <button
                onClick={() => onNavigate('questions')}
                className="flex flex-col items-center justify-center p-3 sm:p-4 bg-gray-50 hover:bg-gray-100 rounded-lg sm:rounded-xl border-2 border-gray-200 transition-all"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
                  <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
                </div>
                <p className="text-xs sm:text-sm font-bold text-gray-900 text-center">Question Bank</p>
              </button>
            </div>
          </div>

          {/* Quick Actions - Desktop */}
          <div className="hidden lg:block bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Actions</h2>
            <div className="space-y-3">
              <button
                onClick={() => onNavigate('students')}
                className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-[#E5A712]/10 to-[#D4951A]/10 hover:from-[#E5A712]/20 hover:to-[#D4951A]/20 rounded-xl border-2 border-[#E5A712]/20 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#E5A712] to-[#D4951A] rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-black" />
                  </div>
                  <div className="text-left">
                    <p className="text-base font-bold text-gray-900">Manage Students</p>
                    <p className="text-xs text-gray-600">View all students</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#E5A712] group-hover:translate-x-1 transition-transform flex-shrink-0" />
              </button>

              <button
                onClick={() => onNavigate('exams')}
                className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl border-2 border-gray-200 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="text-left">
                    <p className="text-base font-bold text-gray-900">Manage Exams</p>
                    <p className="text-xs text-gray-600">Create & configure</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform flex-shrink-0" />
              </button>

              <button
                onClick={() => onNavigate('grades')}
                className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl border-2 border-gray-200 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Target className="w-5 h-5 text-green-600" />
                  </div>
                  <div className="text-left">
                    <p className="text-base font-bold text-gray-900">View Grades</p>
                    <p className="text-xs text-gray-600">Reports & analytics</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform flex-shrink-0" />
              </button>

              <button
                onClick={() => onNavigate('questions')}
                className="w-full flex items-center justify-between p-4 bg-gray-50 hover:bg-gray-100 rounded-xl border-2 border-gray-200 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-5 h-5 text-purple-600" />
                  </div>
                  <div className="text-left">
                    <p className="text-base font-bold text-gray-900">Question Bank</p>
                    <p className="text-xs text-gray-600">Manage questions</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:translate-x-1 transition-transform flex-shrink-0" />
              </button>
            </div>
          </div>
        </div>

        {/* Second Row - Exam Progress and Grade Distribution */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {/* Exam Completion Progress */}
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm">
            <div className="flex items-start sm:items-center justify-between mb-4 sm:mb-6 gap-2">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900">Exam Progress</h2>
                <p className="text-xs sm:text-sm text-gray-600">Completion status</p>
              </div>
              <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-[#E5A712] flex-shrink-0" />
            </div>
            <ResponsiveContainer width="100%" height={200} className="sm:hidden">
              <BarChart data={examCompletionData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" stroke="#6b7280" style={{ fontSize: '10px', fontWeight: 'bold' }} />
                <YAxis dataKey="name" type="category" stroke="#6b7280" style={{ fontSize: '10px', fontWeight: 'bold' }} width={60} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '2px solid #e5e7eb', 
                    borderRadius: '8px',
                    fontWeight: 'bold',
                    fontSize: '11px'
                  }} 
                />
                <Legend wrapperStyle={{ fontSize: '10px', fontWeight: 'bold' }} />
                <Bar dataKey="completed" stackId="a" fill="#22c55e" radius={[0, 4, 4, 0]} name="Done" />
                <Bar dataKey="inProgress" stackId="a" fill="#f97316" radius={[0, 4, 4, 0]} name="Progress" />
                <Bar dataKey="notStarted" stackId="a" fill="#94a3b8" radius={[0, 4, 4, 0]} name="Not" />
              </BarChart>
            </ResponsiveContainer>
            <ResponsiveContainer width="100%" height={250} className="hidden sm:block">
              <BarChart data={examCompletionData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 'bold' }} />
                <YAxis dataKey="name" type="category" stroke="#6b7280" style={{ fontSize: '12px', fontWeight: 'bold' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '2px solid #e5e7eb', 
                    borderRadius: '12px',
                    fontWeight: 'bold'
                  }} 
                />
                <Legend wrapperStyle={{ fontSize: '12px', fontWeight: 'bold' }} />
                <Bar dataKey="completed" stackId="a" fill="#22c55e" radius={[0, 4, 4, 0]} name="Completed" />
                <Bar dataKey="inProgress" stackId="a" fill="#f97316" radius={[0, 4, 4, 0]} name="In Progress" />
                <Bar dataKey="notStarted" stackId="a" fill="#94a3b8" radius={[0, 4, 4, 0]} name="Not Started" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Grade Distribution */}
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm">
            <div className="flex items-start sm:items-center justify-between mb-4 sm:mb-6 gap-2">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900">Grade Distribution</h2>
                <p className="text-xs sm:text-sm text-gray-600">Current performance</p>
              </div>
              <Award className="w-5 h-5 sm:w-6 sm:h-6 text-[#E5A712] flex-shrink-0" />
            </div>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={200} className="sm:hidden">
                <PieChart>
                  <Pie
                    data={gradeDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ count }) => `${count}`}
                    outerRadius={60}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {gradeDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '2px solid #e5e7eb', 
                      borderRadius: '8px',
                      fontWeight: 'bold',
                      fontSize: '11px'
                    }} 
                  />
                  <Legend wrapperStyle={{ fontSize: '10px', fontWeight: 'bold' }} />
                </PieChart>
              </ResponsiveContainer>
              <ResponsiveContainer width="100%" height={250} className="hidden sm:block">
                <PieChart>
                  <Pie
                    data={gradeDistributionData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, count }) => `${count}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="count"
                  >
                    {gradeDistributionData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#fff', 
                      border: '2px solid #e5e7eb', 
                      borderRadius: '12px',
                      fontWeight: 'bold'
                    }} 
                  />
                  <Legend wrapperStyle={{ fontSize: '11px', fontWeight: 'bold' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bottom Row - Recent Activity and Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* Recent Activity */}
          <div className="lg:col-span-2 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm">
            <div className="flex items-start sm:items-center justify-between mb-4 sm:mb-6 gap-2">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-gray-900">Recent Activity</h2>
                <p className="text-xs sm:text-sm text-gray-600">Latest student actions</p>
              </div>
              <Activity className="w-5 h-5 sm:w-6 sm:h-6 text-[#E5A712] flex-shrink-0" />
            </div>
            <div className="space-y-2 sm:space-y-3">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3 hover:bg-gray-50 rounded-lg transition-all">
                  <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    activity.type === 'submission' ? 'bg-blue-100' :
                    activity.type === 'completion' ? 'bg-green-100' :
                    activity.type === 'start' ? 'bg-orange-100' :
                    activity.type === 'flag' ? 'bg-amber-100' : 'bg-purple-100'
                  }`}>
                    {activity.type === 'submission' && <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />}
                    {activity.type === 'completion' && <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />}
                    {activity.type === 'start' && <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" />}
                    {activity.type === 'flag' && <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />}
                    {activity.type === 'system' && <GitBranch className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm text-gray-900">
                      <span className="font-bold">{activity.student}</span> {activity.action}
                    </p>
                    <p className="text-[10px] sm:text-xs text-gray-500 mt-0.5">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Alerts & Deadlines */}
          <div className="space-y-4 sm:space-y-6">
            {/* Flagged Students */}
            {flaggedStudents.length > 0 && (
              <div className="bg-amber-50 rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-amber-200 shadow-sm">
                <div className="flex items-center gap-2 mb-3 sm:mb-4">
                  <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 flex-shrink-0" />
                  <h3 className="text-sm sm:text-base font-bold text-amber-900">Flagged Students</h3>
                </div>
                <div className="space-y-2 sm:space-y-3">
                  {flaggedStudents.map((student, idx) => (
                    <div key={idx} className="bg-white rounded-lg p-2 sm:p-3 border border-amber-200">
                      <p className="text-xs sm:text-sm font-bold text-gray-900">{student.name}</p>
                      <p className="text-[10px] sm:text-xs text-gray-600 mt-1">{student.reason}</p>
                      <span className={`inline-block mt-1 sm:mt-2 px-2 py-0.5 rounded text-[10px] sm:text-xs font-bold ${
                        student.severity === 'high' ? 'bg-red-100 text-red-700' : 'bg-orange-100 text-orange-700'
                      }`}>
                        {student.severity === 'high' ? 'High Priority' : 'Medium Priority'}
                      </span>
                    </div>
                  ))}
                </div>
                <button 
                  onClick={() => onNavigate('students')}
                  className="w-full mt-3 sm:mt-4 px-4 py-2 bg-amber-600 text-white rounded-lg font-bold hover:bg-amber-700 transition-all text-sm"
                >
                  Review Students
                </button>
              </div>
            )}

            {/* Upcoming Deadlines */}
            <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#E5A712] flex-shrink-0" />
                <h3 className="text-sm sm:text-base font-bold text-gray-900">Upcoming Deadlines</h3>
              </div>
              <div className="space-y-2 sm:space-y-3">
                {upcomingDeadlines.map((deadline) => (
                  <div key={deadline.id} className={`rounded-lg p-2 sm:p-3 border-2 ${
                    deadline.status === 'urgent' ? 'bg-red-50 border-red-200' :
                    deadline.status === 'warning' ? 'bg-orange-50 border-orange-200' :
                    'bg-blue-50 border-blue-200'
                  }`}>
                    <p className="text-xs sm:text-sm font-bold text-gray-900">{deadline.exam}</p>
                    <p className="text-[10px] sm:text-xs text-gray-600 mt-0.5 sm:mt-1">{deadline.group}</p>
                    <div className="flex items-center justify-between mt-1 sm:mt-2">
                      <span className="text-[10px] sm:text-xs text-gray-500">{deadline.deadline}</span>
                      <span className={`text-[10px] sm:text-xs font-bold ${
                        deadline.status === 'urgent' ? 'text-red-600' :
                        deadline.status === 'warning' ? 'text-orange-600' :
                        'text-blue-600'
                      }`}>
                        {deadline.daysLeft} days
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
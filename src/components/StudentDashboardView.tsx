import React from 'react';
import { BookOpen, CheckCircle2, Clock, Code2, Brain, Calendar, FileText, Activity, AlertCircle, PlayCircle, GitBranch, SettingsIcon, LayoutDashboard, Award, TrendingUp } from 'lucide-react';

interface StudentDashboardViewProps {
  userName: string;
}

export default function StudentDashboardView({ userName }: StudentDashboardViewProps) {
  // Mock data - v reálnej aplikácii z backendu
  const stats = {
    totalExams: 3,
    completed: 1,
    inProgress: 1,
    notStarted: 1,
    averageScore: 85,
    finalGrade: 'B' // Final grade based on completed exams
  };

  const exams = [
    { id: 'ipc', name: 'IPC Assignment', status: 'completed', score: 85, deadline: '2026-02-10', icon: Code2 },
    { id: 'copymaster', name: 'CopyMaster', status: 'not-started', score: null, deadline: '2026-02-20', icon: Code2 },
    { id: 'classic', name: 'Classic Exam', status: 'in-progress', score: null, progress: '3/5', deadline: '2026-02-15', icon: Brain }
  ];

  // Farba pre známku
  const getGradeColor = (grade: string) => {
    switch(grade) {
      case 'A': return 'from-green-500 to-green-600';
      case 'B': return 'from-blue-500 to-blue-600';
      case 'C': return 'from-[#E5A712] to-[#D4951A]';
      case 'D': return 'from-orange-500 to-orange-600';
      case 'E': return 'from-red-500 to-red-600';
      case 'F': case 'X': return 'from-gray-700 to-gray-900';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  // Výpočet dní do deadline
  const getDaysUntil = (deadline: string) => {
    const today = new Date('2026-02-12');
    const deadlineDate = new Date(deadline);
    const diff = Math.ceil((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diff;
  };

  // Nájsť rozrobenú skúšku
  const inProgressExam = exams.find(e => e.status === 'in-progress');
  const nextExam = exams.find(e => e.status === 'not-started');

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Welcome Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-1 sm:mb-2">
          Welcome back, {userName.split(' ')[0]}! 👋
        </h1>
        <p className="text-sm sm:text-base text-gray-600">
          Here's your progress in the Operating Systems course
        </p>
      </div>

      {/* Overview Cards */}
      <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4">Overview</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
          {/* Current Grade */}
          <div className={`flex flex-col items-center justify-center bg-gradient-to-br ${getGradeColor(stats.finalGrade)} rounded-lg sm:rounded-xl p-3 sm:p-4 text-white shadow-lg`}>
            <div className="hidden sm:flex w-10 h-10 sm:w-12 sm:h-12 bg-white/20 rounded-lg items-center justify-center mb-2">
              <Award className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold mb-1">{stats.finalGrade}</p>
            <p className="text-xs sm:text-sm font-bold text-center">Current Grade</p>
          </div>

          {/* Go to Exams tab */}
          <button 
            className="flex flex-col items-center justify-center p-3 sm:p-4 bg-gradient-to-r from-[#E5A712]/10 to-[#D4951A]/10 hover:from-[#E5A712]/20 hover:to-[#D4951A]/20 rounded-lg sm:rounded-xl border-2 border-[#E5A712]/30 transition-all group"
            onClick={() => {/* Navigate to Exams tab */}}
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#E5A712] to-[#D4951A] rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              {inProgressExam ? (
                <PlayCircle className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
              ) : (
                <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
              )}
            </div>
            <p className="text-xs sm:text-sm font-bold text-gray-900 text-center">Exams</p>
          </button>

          {/* Go to Projects tab */}
          <button 
            className="flex flex-col items-center justify-center p-3 sm:p-4 bg-gray-50 hover:bg-gray-100 rounded-lg sm:rounded-xl border-2 border-gray-200 transition-all group"
            onClick={() => {/* Navigate to Projects tab */}}
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <GitBranch className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600" />
            </div>
            <p className="text-xs sm:text-sm font-bold text-gray-900 text-center">Projects</p>
          </button>

          {/* Go to Settings tab */}
          <button 
            className="flex flex-col items-center justify-center p-3 sm:p-4 bg-gray-50 hover:bg-gray-100 rounded-lg sm:rounded-xl border-2 border-gray-200 transition-all group"
            onClick={() => {/* Navigate to Settings tab */}}
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
              <SettingsIcon className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600" />
            </div>
            <p className="text-xs sm:text-sm font-bold text-gray-900 text-center">Settings</p>
          </button>
        </div>
      </div>

      {/* Exam List & Deadlines */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {/* Exam List */}
        <div className="lg:col-span-2 bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4 sm:mb-6">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">Your Exams</h2>
              <p className="text-xs sm:text-sm text-gray-600">Current status and scores</p>
            </div>
            <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-[#E5A712]" />
          </div>
          <div className="space-y-3">
            {exams.map((exam) => {
              const Icon = exam.icon;
              const daysLeft = getDaysUntil(exam.deadline);
              return (
                <div
                  key={exam.id}
                  className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 hover:bg-gray-50 rounded-lg transition-all border-2 border-transparent hover:border-gray-200 cursor-pointer"
                >
                  <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    exam.status === 'completed' ? 'bg-green-100' :
                    exam.status === 'in-progress' ? 'bg-orange-100' :
                    'bg-gray-100'
                  }`}>
                    <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${
                      exam.status === 'completed' ? 'text-green-600' :
                      exam.status === 'in-progress' ? 'text-orange-600' :
                      'text-gray-600'
                    }`} />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 text-sm sm:text-base">{exam.name}</h3>
                    <p className="text-xs sm:text-sm text-gray-500">
                      {exam.status === 'completed' && '✅ Completed'}
                      {exam.status === 'in-progress' && `⏰ In Progress • ${exam.progress} questions`}
                      {exam.status === 'not-started' && `📅 ${daysLeft} days left`}
                    </p>
                  </div>

                  <div className="text-right flex-shrink-0">
                    {exam.score !== null ? (
                      <>
                        <p className="text-xl sm:text-2xl font-bold text-[#E5A712]">{exam.score}</p>
                        <p className="text-xs text-gray-500">points</p>
                      </>
                    ) : (
                      <p className="text-xl sm:text-2xl font-bold text-gray-400">—</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upcoming Deadlines */}
        <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-4 sm:mb-6">
            <Calendar className="w-5 h-5 sm:w-6 sm:h-6 text-[#E5A712]" />
            <h3 className="text-lg sm:text-xl font-bold text-gray-900">Deadlines</h3>
          </div>
          <div className="space-y-3">
            {exams.filter(e => e.status !== 'completed').map((exam) => {
              const daysLeft = getDaysUntil(exam.deadline);
              const isUrgent = daysLeft <= 3;
              return (
                <div
                  key={exam.id}
                  className={`rounded-lg p-3 border-2 ${
                    isUrgent ? 'bg-red-50 border-red-200' : 'bg-blue-50 border-blue-200'
                  }`}
                >
                  <p className="text-sm font-bold text-gray-900">{exam.name}</p>
                  <p className="text-xs text-gray-600 mt-1">{exam.deadline}</p>
                  <div className="flex items-center justify-between mt-2">
                    <span className={`text-xs font-bold ${
                      isUrgent ? 'text-red-600' : 'text-blue-600'
                    }`}>
                      {daysLeft} days left
                    </span>
                    {isUrgent && <AlertCircle className="w-4 h-4 text-red-600" />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
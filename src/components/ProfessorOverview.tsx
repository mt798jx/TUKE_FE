import React, { useState } from 'react';
import { LogOut, Menu, X as CloseIcon } from 'lucide-react';
import ProfessorDashboard from './ProfessorDashboard';
import ExamManagement from './ExamManagement';
import Students from './Students';
import ProfessorGradesView from './ProfessorGradesView';
import QuestionBank from './QuestionBank';

interface ProfessorOverviewProps {
  onLogout: () => void;
  userName: string;
}

type ActiveView = 'dashboard' | 'students' | 'exams' | 'grades' | 'questions';

export default function ProfessorOverview({ onLogout, userName }: ProfessorOverviewProps) {
  const [activeView, setActiveView] = useState<ActiveView>('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#E5A712] to-[#D4951A] sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            {/* Logo and Title */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-black rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-[#E5A712] font-bold text-lg">OS</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg sm:text-xl font-bold text-black">Operating Systems Platform</h1>
                <p className="text-xs text-black/70">Professor Dashboard • TU Košice</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-2">
              <button
                onClick={() => setActiveView('dashboard')}
                className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                  activeView === 'dashboard'
                    ? 'bg-black text-[#E5A712]'
                    : 'text-black hover:bg-black/10'
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveView('students')}
                className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                  activeView === 'students'
                    ? 'bg-black text-[#E5A712]'
                    : 'text-black hover:bg-black/10'
                }`}
              >
                Students
              </button>
              <button
                onClick={() => setActiveView('exams')}
                className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                  activeView === 'exams'
                    ? 'bg-black text-[#E5A712]'
                    : 'text-black hover:bg-black/10'
                }`}
              >
                Exams
              </button>
              <button
                onClick={() => setActiveView('grades')}
                className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                  activeView === 'grades'
                    ? 'bg-black text-[#E5A712]'
                    : 'text-black hover:bg-black/10'
                }`}
              >
                Grades
              </button>
              <button
                onClick={() => setActiveView('questions')}
                className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                  activeView === 'questions'
                    ? 'bg-black text-[#E5A712]'
                    : 'text-black hover:bg-black/10'
                }`}
              >
                Questions
              </button>
            </nav>

            {/* User Menu */}
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-3 px-3 py-2 bg-black/10 rounded-lg">
                <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center text-[#E5A712] font-bold text-sm">
                  {userName.split(' ').map(n => n[0]).join('').toUpperCase()}
                </div>
                <div className="hidden lg:block">
                  <p className="text-xs text-black/70">Professor</p>
                  <p className="font-bold text-black text-sm">{userName}</p>
                </div>
              </div>
              <button 
                onClick={onLogout}
                className="hidden sm:flex items-center gap-2 px-3 py-2 bg-black text-[#E5A712] rounded-lg hover:bg-black/90 transition-all font-bold text-sm">
                <LogOut className="w-4 h-4" />
                <span className="hidden lg:inline">Logout</span>
              </button>
              
              {/* Mobile menu button */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 text-black hover:bg-black/10 rounded-lg"
              >
                {mobileMenuOpen ? <CloseIcon className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-2 border-t-2 border-black/10 pt-4">
              <button
                onClick={() => {
                  setActiveView('dashboard');
                  setMobileMenuOpen(false);
                }}
                className={`w-full px-4 py-3 rounded-lg font-bold text-left transition-all ${
                  activeView === 'dashboard'
                    ? 'bg-black text-[#E5A712]'
                    : 'text-black hover:bg-black/10'
                }`}
              >
                📊 Dashboard
              </button>
              <button
                onClick={() => {
                  setActiveView('students');
                  setMobileMenuOpen(false);
                }}
                className={`w-full px-4 py-3 rounded-lg font-bold text-left transition-all ${
                  activeView === 'students'
                    ? 'bg-black text-[#E5A712]'
                    : 'text-black hover:bg-black/10'
                }`}
              >
                👥 Students
              </button>
              <button
                onClick={() => {
                  setActiveView('exams');
                  setMobileMenuOpen(false);
                }}
                className={`w-full px-4 py-3 rounded-lg font-bold text-left transition-all ${
                  activeView === 'exams'
                    ? 'bg-black text-[#E5A712]'
                    : 'text-black hover:bg-black/10'
                }`}
              >
                ⚙️ Exams
              </button>
              <button
                onClick={() => {
                  setActiveView('grades');
                  setMobileMenuOpen(false);
                }}
                className={`w-full px-4 py-3 rounded-lg font-bold text-left transition-all ${
                  activeView === 'grades'
                    ? 'bg-black text-[#E5A712]'
                    : 'text-black hover:bg-black/10'
                }`}
              >
                📈 Grades
              </button>
              <button
                onClick={() => {
                  setActiveView('questions');
                  setMobileMenuOpen(false);
                }}
                className={`w-full px-4 py-3 rounded-lg font-bold text-left transition-all ${
                  activeView === 'questions'
                    ? 'bg-black text-[#E5A712]'
                    : 'text-black hover:bg-black/10'
                }`}
              >
                📚 Questions
              </button>
              <div className="pt-2 border-t-2 border-black/10 mt-2">
                <div className="flex items-center gap-3 px-4 py-2">
                  <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-[#E5A712] font-bold">
                    {userName.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </div>
                  <div>
                    <p className="text-xs text-black/70">Professor</p>
                    <p className="font-bold text-black">{userName}</p>
                  </div>
                </div>
                <button 
                  onClick={onLogout}
                  className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-3 bg-black text-[#E5A712] rounded-lg hover:bg-black/90 transition-all font-bold">
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main>
        {activeView === 'dashboard' && <ProfessorDashboard onNavigate={setActiveView} />}
        {activeView === 'students' && <Students />}
        {activeView === 'exams' && <ExamManagement onNavigate={setActiveView} />}
        {activeView === 'grades' && <ProfessorGradesView />}
        {activeView === 'questions' && <QuestionBank />}
      </main>
    </div>
  );
}
import React, { useState } from 'react';
import WelcomePage from './WelcomePage';
import StudentDashboard from './StudentDashboard';
import ProgrammingExam from './ProgrammingExam';
import ClassicExam from './ClassicExam';
import ProfessorOverview from './ProfessorOverview';

export type ExamMode = 'ipc' | 'copymaster' | 'classic' | null;
export type UserRole = 'student' | 'professor' | null;

export interface ExamState {
  phase: 'analyzing' | 'ready' | 'in-progress' | 'completed';
  questions?: Question[];
  currentQuestionIndex?: number;
  answers?: Answer[];
}

export interface Question {
  id: string;
  text: string;
  relatedFile?: string;
  relatedFunction?: string;
  codeSnippet?: string;
}

export interface Answer {
  questionId: string;
  text: string;
  timestamp: Date;
}

export default function MainApp() {
  const [currentView, setCurrentView] = useState<'welcome' | 'dashboard' | 'exam' | 'professor'>('welcome');
  const [activeExam, setActiveExam] = useState<ExamMode>(null);
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');

  const handleLogin = (role: 'student' | 'professor', name: string, email: string) => {
    setUserRole(role);
    setUserName(name);
    setUserEmail(email);
    setCurrentView(role === 'student' ? 'dashboard' : 'professor');
  };

  const handleLogout = () => {
    setUserRole(null);
    setUserName('');
    setUserEmail('');
    setActiveExam(null);
    setCurrentView('welcome');
  };

  const handleStartExam = (examType: ExamMode) => {
    setActiveExam(examType);
    setCurrentView('exam');
  };

  const handleExitExam = () => {
    setActiveExam(null);
    setCurrentView('dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {currentView === 'welcome' && (
        <WelcomePage onLogin={handleLogin} />
      )}

      {currentView === 'dashboard' && userRole === 'student' && (
        <StudentDashboard 
          onStartExam={handleStartExam} 
          onLogout={handleLogout}
          userName={userName}
        />
      )}

      {currentView === 'exam' && (activeExam === 'ipc' || activeExam === 'copymaster') && (
        <ProgrammingExam examType={activeExam} onExit={handleExitExam} />
      )}

      {currentView === 'exam' && activeExam === 'classic' && (
        <ClassicExam onExit={handleExitExam} />
      )}

      {currentView === 'professor' && userRole === 'professor' && (
        <ProfessorOverview onLogout={handleLogout} userName={userName} />
      )}
    </div>
  );
}
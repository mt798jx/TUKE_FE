import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Lock, Unlock, Save, ArrowLeft, MessageSquare, X, Users } from 'lucide-react';
import ExamGroupManagement from './ExamGroupManagement';
import { ALL_STUDENTS } from '../utils/students';

interface ExamConfig {
  id: string;
  name: string;
  type: 'ipc' | 'copymaster' | 'classic';
  enabled: boolean;
  availableFrom?: Date;
  availableUntil?: Date;
  customQuestions?: CustomQuestion[];
  examGroups?: ExamGroup[];
}

interface ExamGroup {
  id: string;
  name: string;
  examDate: Date;
  studentIds: string[];
  questionIds: string[];
}

interface CustomQuestion {
  id: string;
  text: string;
  type: 'theory' | 'code-specific';
}

interface ExamManagementProps {
  onClose?: () => void;
  onNavigate?: (view: 'questions') => void;
}

export default function ExamManagement({ onClose, onNavigate }: ExamManagementProps) {
  const [exams, setExams] = useState<ExamConfig[]>([
    {
      id: '1',
      name: 'IPC Programming Assignment',
      type: 'ipc',
      enabled: true,
      availableFrom: new Date(),
      availableUntil: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    },
    {
      id: '2',
      name: 'CopyMaster Programming Assignment',
      type: 'copymaster',
      enabled: false,
      availableFrom: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
    },
    {
      id: '3',
      name: 'Classic Oral Exam',
      type: 'classic',
      enabled: false
    }
  ]);

  const [managingGroupsFor, setManagingGroupsFor] = useState<ExamConfig | null>(null);

  const toggleExamAccess = (examId: string) => {
    setExams(exams.map(exam => 
      exam.id === examId ? { ...exam, enabled: !exam.enabled } : exam
    ));
  };

  const openGroupManager = (exam: ExamConfig) => {
    setManagingGroupsFor(exam);
  };

  const closeGroupManager = () => {
    setManagingGroupsFor(null);
  };

  const saveExamGroups = (groups: ExamGroup[]) => {
    if (!managingGroupsFor) return;
    
    setExams(exams.map(exam =>
      exam.id === managingGroupsFor.id
        ? { ...exam, examGroups: groups }
        : exam
    ));
  };

  // Group Manager View
  if (managingGroupsFor) {
    const currentExam = exams.find(e => e.id === managingGroupsFor.id);
    const questions = currentExam?.customQuestions || [];

    return (
      <ExamGroupManagement
        examName={managingGroupsFor.name}
        questions={questions}
        onClose={closeGroupManager}
        onSave={saveExamGroups}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Exam Management ⚙️
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Nastavenie skúšok, prístupov a správa skúškových skupín
          </p>
        </div>

        {/* Exams List */}
        <div className="space-y-4 sm:space-y-6">
          {exams.map((exam) => (
            <div key={exam.id} className="bg-white rounded-xl sm:rounded-2xl border-2 border-gray-200 overflow-hidden shadow-sm">
              {/* Exam Header */}
              <div className="p-4 sm:p-6 bg-gradient-to-r from-gray-50 to-white">
                <div className="flex flex-col gap-4">
                  {/* Title and Status */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900">{exam.name}</h3>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleExamAccess(exam.id)}
                        className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                          exam.enabled
                            ? 'bg-green-50 text-green-700 border-2 border-green-300'
                            : 'bg-gray-100 text-gray-600 border-2 border-gray-300'
                        }`}
                      >
                        {exam.enabled ? (
                          <>
                            <Unlock className="w-4 h-4" />
                            <span className="hidden sm:inline">Enabled</span>
                            <span className="sm:hidden">On</span>
                          </>
                        ) : (
                          <>
                            <Lock className="w-4 h-4" />
                            <span className="hidden sm:inline">Disabled</span>
                            <span className="sm:hidden">Off</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Date Range */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-2">
                        Available From
                      </label>
                      <input
                        type="datetime-local"
                        value={exam.availableFrom ? new Date(exam.availableFrom).toISOString().slice(0, 16) : ''}
                        onChange={(e) => {
                          setExams(exams.map(ex =>
                            ex.id === exam.id
                              ? { ...ex, availableFrom: new Date(e.target.value) }
                              : ex
                          ));
                        }}
                        className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E5A712] focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-2">
                        Available Until
                      </label>
                      <input
                        type="datetime-local"
                        value={exam.availableUntil ? new Date(exam.availableUntil).toISOString().slice(0, 16) : ''}
                        onChange={(e) => {
                          setExams(exams.map(ex =>
                            ex.id === exam.id
                              ? { ...ex, availableUntil: new Date(e.target.value) }
                              : ex
                          ));
                        }}
                        className="w-full px-3 py-2 border-2 border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#E5A712] focus:border-transparent"
                      />
                    </div>
                  </div>

                  {/* Question Management */}
                  {exam.type === 'classic' ? (
                    <div className="pt-4 border-t-2 border-gray-100 space-y-3">
                      {/* Question Bank - Navigate to Questions Tab */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                        <div>
                          <p className="text-sm font-semibold text-gray-700">Question Bank</p>
                          <p className="text-xs text-gray-500 mt-1">
                            Centrálna banka otázok pre všetky klasické skúšky
                          </p>
                        </div>
                        {onNavigate && (
                          <button
                            onClick={() => onNavigate('questions')}
                            className="w-full sm:w-auto px-4 py-2 bg-gradient-to-r from-[#E5A712] to-[#D4951A] text-black rounded-lg hover:shadow-lg transition-all font-bold text-sm flex items-center justify-center gap-2"
                          >
                            <MessageSquare className="w-4 h-4" />
                            Otvoriť Question Bank
                          </button>
                        )}
                      </div>

                      {/* Exam Groups */}
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-3 border-t-2 border-gray-100">
                        <div>
                          <p className="text-sm font-semibold text-gray-700">Skúškové skupiny</p>
                          <p className="text-xs text-gray-500 mt-1">
                            {exam.examGroups?.length || 0} skupina{exam.examGroups?.length !== 1 ? (exam.examGroups?.length || 0) > 4 ? 'ín' : 'y' : ''} študentov
                          </p>
                        </div>
                        <button
                          onClick={() => openGroupManager(exam)}
                          className="w-full sm:w-auto px-4 py-2 border-2 border-[#E5A712] text-[#D4951A] rounded-lg hover:bg-[#E5A712]/10 transition-all font-bold text-sm flex items-center justify-center gap-2"
                        >
                          <Users className="w-4 h-4" />
                          Spravovať skupiny
                        </button>
                      </div>

                      {/* Info Box */}
                      <div className="bg-gradient-to-br from-[#E5A712]/10 to-[#D4951A]/10 border-2 border-[#E5A712]/30 rounded-lg p-3 sm:p-4">
                        <p className="text-xs sm:text-sm text-gray-800 leading-relaxed">
                          <strong>📝 Klasická skúška:</strong> Prejdite do <strong>Question Bank</strong> tabu pre správu otázok, potom vytvorte skúškové skupiny a priraďte im študentov a otázky.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="pt-4 border-t-2 border-gray-100">
                      <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-3 sm:p-4">
                        <p className="text-xs sm:text-sm text-blue-800 leading-relaxed">
                          <strong>🤖 AI-Generated Questions:</strong> Questions for this exam are automatically created based on student repository analysis.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-6 border-t-2 border-gray-200">
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-all"
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-[#E5A712] to-[#D4951A] text-black rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
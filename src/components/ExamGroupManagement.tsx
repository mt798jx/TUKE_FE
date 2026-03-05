import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Users, Save, ArrowLeft, X, UserCheck, MessageSquare, BookOpen, Eye, Calendar } from 'lucide-react';
import StudentDetailView from './StudentDetailView';
import { ALL_STUDENTS } from '../utils/students';

interface ExamGroup {
  id: string;
  name: string;
  examDate: Date;
  studentIds: string[];
  questionIds: string[];
}

interface Student {
  id: string;
  name: string;
  email: string;
  labGroup: string;
}

interface Question {
  id: string;
  text: string;
  type: 'theory' | 'code-specific';
}

interface ExamGroupManagementProps {
  examName: string;
  questions: Question[];
  allStudents?: Student[]; // Add optional students prop
  onClose: () => void;
  onSave: (groups: ExamGroup[]) => void;
}

export default function ExamGroupManagement({ examName, questions, allStudents: providedStudents, onClose, onSave }: ExamGroupManagementProps) {
  // Mock students - použijú sa ak nie sú poskytnuté
  const defaultStudents: Student[] = [
    { id: '1', name: 'Ján Novák', email: 'jan.novak@tuke.sk', labGroup: 'Lab Group A' },
    { id: '2', name: 'Mária Kováčová', email: 'maria.kovacova@tuke.sk', labGroup: 'Lab Group A' },
    { id: '3', name: 'Peter Horváth', email: 'peter.horvath@tuke.sk', labGroup: 'Lab Group A' },
    { id: '4', name: 'Jana Malá', email: 'jana.mala@tuke.sk', labGroup: 'Lab Group B' },
    { id: '5', name: 'Martin Veľký', email: 'martin.velky@tuke.sk', labGroup: 'Lab Group B' },
    { id: '6', name: 'Eva Nová', email: 'eva.nova@tuke.sk', labGroup: 'Lab Group C' },
    { id: '7', name: 'Tomáš Starý', email: 'tomas.stary@tuke.sk', labGroup: 'Lab Group C' },
    { id: '8', name: 'Lucia Mladá', email: 'lucia.mlada@tuke.sk', labGroup: 'Lab Group C' },
  ];

  const allStudents = providedStudents || defaultStudents;

  // Mock data - už existujúce skupiny
  const [examGroups, setExamGroups] = useState<ExamGroup[]>([
    {
      id: '1',
      name: 'Skupina A - Ranná (10:00)',
      examDate: new Date('2026-03-15T10:00'),
      studentIds: ['1', '2', '3'],
      questionIds: questions.slice(0, 3).map(q => q.id)
    },
    {
      id: '2',
      name: 'Skupina B - Popoludňajšia (14:00)',
      examDate: new Date('2026-03-15T14:00'),
      studentIds: ['4', '5'],
      questionIds: questions.slice(1, 4).map(q => q.id)
    }
  ]);
  
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [editingGroup, setEditingGroup] = useState<ExamGroup | null>(null);
  const [currentStep, setCurrentStep] = useState<'info' | 'students' | 'questions'>('info');
  
  const [formData, setFormData] = useState({
    name: '',
    examDate: '',
    selectedStudents: [] as string[],
    selectedQuestions: [] as string[],
  });

  const startCreateGroup = () => {
    setFormData({
      name: '',
      examDate: '',
      selectedStudents: [],
      selectedQuestions: [],
    });
    setCurrentStep('info');
    setIsCreating(true);
    setEditingGroup(null);
  };

  const startEditGroup = (group: ExamGroup) => {
    setFormData({
      name: group.name,
      examDate: new Date(group.examDate).toISOString().slice(0, 16),
      selectedStudents: [...group.studentIds],
      selectedQuestions: [...group.questionIds],
    });
    setCurrentStep('info');
    setIsCreating(true);
    setEditingGroup(group);
  };

  const cancelForm = () => {
    setIsCreating(false);
    setEditingGroup(null);
    setCurrentStep('info');
    setFormData({
      name: '',
      examDate: '',
      selectedStudents: [],
      selectedQuestions: [],
    });
  };

  const toggleStudent = (studentId: string) => {
    setFormData(prev => ({
      ...prev,
      selectedStudents: prev.selectedStudents.includes(studentId)
        ? prev.selectedStudents.filter(id => id !== studentId)
        : [...prev.selectedStudents, studentId]
    }));
  };

  const toggleQuestion = (questionId: string) => {
    setFormData(prev => ({
      ...prev,
      selectedQuestions: prev.selectedQuestions.includes(questionId)
        ? prev.selectedQuestions.filter(id => id !== questionId)
        : [...prev.selectedQuestions, questionId]
    }));
  };

  const selectAllStudents = () => {
    setFormData(prev => ({
      ...prev,
      selectedStudents: allStudents.map(s => s.id)
    }));
  };

  const deselectAllStudents = () => {
    setFormData(prev => ({
      ...prev,
      selectedStudents: []
    }));
  };

  const selectAllQuestions = () => {
    setFormData(prev => ({
      ...prev,
      selectedQuestions: questions.map(q => q.id)
    }));
  };

  const deselectAllQuestions = () => {
    setFormData(prev => ({
      ...prev,
      selectedQuestions: []
    }));
  };

  const saveGroup = () => {
    console.log('Saving group with data:', {
      name: formData.name,
      examDate: formData.examDate,
      selectedStudents: formData.selectedStudents,
      selectedQuestions: formData.selectedQuestions
    });

    if (!formData.name.trim()) {
      alert('Prosím zadajte názov skupiny');
      return;
    }

    if (!formData.examDate) {
      alert('Prosím vyberte dátum a čas skúšky');
      return;
    }

    if (formData.selectedStudents.length === 0) {
      alert('Prosím vyberte aspoň 1 študenta');
      return;
    }

    if (formData.selectedQuestions.length === 0) {
      alert('Prosím vyberte aspoň 1 otázku');
      return;
    }

    const newGroup: ExamGroup = {
      id: editingGroup?.id || Date.now().toString(),
      name: formData.name,
      examDate: new Date(formData.examDate),
      studentIds: formData.selectedStudents,
      questionIds: formData.selectedQuestions,
    };

    if (editingGroup) {
      setExamGroups(prev => prev.map(g => g.id === editingGroup.id ? newGroup : g));
    } else {
      setExamGroups(prev => [...prev, newGroup]);
    }

    cancelForm();
  };

  const deleteGroup = (groupId: string) => {
    if (confirm('Naozaj chcete odstrániť túto skúškovú skupinu?')) {
      setExamGroups(prev => prev.filter(g => g.id !== groupId));
    }
  };

  const handleSaveAll = () => {
    onSave(examGroups);
    onClose();
  };

  // Creation/Edit Form
  if (isCreating) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#E5A712] to-[#D4951A] px-6 sm:px-8 py-6 flex items-center justify-between flex-shrink-0">
            <div className="flex-1 min-w-0">
              <h2 className="text-xl sm:text-2xl font-bold text-black truncate">
                {editingGroup ? 'Upraviť skúškovú skupinu' : 'Nová skúšková skupina'}
              </h2>
              <p className="text-sm text-black/70 truncate">{examName}</p>
            </div>
            <button
              onClick={cancelForm}
              className="p-2 hover:bg-black/10 rounded-lg transition-all flex-shrink-0"
            >
              <X className="w-6 h-6 text-black" />
            </button>
          </div>

          {/* Steps */}
          <div className="flex items-center justify-center gap-2 px-6 py-4 bg-gray-50 border-b-2 border-gray-200">
            <button
              onClick={() => setCurrentStep('info')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                currentStep === 'info' 
                  ? 'bg-[#E5A712] text-black' 
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span className="hidden sm:inline">1. Info</span>
              <span className="sm:hidden">1</span>
            </button>
            <div className="w-8 h-0.5 bg-gray-300"></div>
            <button
              onClick={() => setCurrentStep('students')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                currentStep === 'students' 
                  ? 'bg-[#E5A712] text-black' 
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Users className="w-4 h-4" />
              <span className="hidden sm:inline">2. Študenti</span>
              <span className="sm:hidden">2</span>
            </button>
            <div className="w-8 h-0.5 bg-gray-300"></div>
            <button
              onClick={() => setCurrentStep('questions')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold text-sm transition-all ${
                currentStep === 'questions' 
                  ? 'bg-[#E5A712] text-black' 
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span className="hidden sm:inline">3. Otázky</span>
              <span className="sm:hidden">3</span>
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6 sm:p-8">
            {/* Step 1: Basic Info */}
            {currentStep === 'info' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Názov skupiny *
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="napr. Skupina A - 10:00"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5A712] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Dátum a čas skúšky *
                  </label>
                  <input
                    type="datetime-local"
                    value={formData.examDate}
                    onChange={(e) => setFormData(prev => ({ ...prev, examDate: e.target.value }))}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5A712] focus:border-transparent"
                  />
                </div>

                <div className="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
                  <p className="text-sm text-blue-800">
                    <strong>ℹ️ Tip:</strong> Po vytvorení základných informácií prejdite na výber študentov a otázok.
                  </p>
                </div>
              </div>
            )}

            {/* Step 2: Select Students */}
            {currentStep === 'students' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-900">
                    Vyberte študentov ({formData.selectedStudents.length}/{allStudents.length})
                  </h3>
                  <div className="flex gap-2">
                    <button
                      onClick={selectAllStudents}
                      className="px-3 py-1.5 text-sm border-2 border-[#E5A712] text-[#E5A712] rounded-lg hover:bg-[#E5A712]/10 transition-all font-bold"
                    >
                      Všetci
                    </button>
                    <button
                      onClick={deselectAllStudents}
                      className="px-3 py-1.5 text-sm border-2 border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-all font-bold"
                    >
                      Žiadny
                    </button>
                  </div>
                </div>

                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {allStudents.map(student => (
                    <div
                      key={student.id}
                      onClick={() => toggleStudent(student.id)}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        formData.selectedStudents.includes(student.id)
                          ? 'bg-[#E5A712]/10 border-[#E5A712]'
                          : 'bg-white border-gray-200 hover:border-[#E5A712]/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 ${
                          formData.selectedStudents.includes(student.id)
                            ? 'bg-[#E5A712] border-[#E5A712]'
                            : 'bg-white border-gray-300'
                        }`}>
                          {formData.selectedStudents.includes(student.id) && (
                            <UserCheck className="w-4 h-4 text-black" />
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-gray-900">{student.name}</p>
                          <p className="text-sm text-gray-600">{student.email}</p>
                          <p className="text-xs text-gray-500 mt-1">{student.labGroup}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Select Questions */}
            {currentStep === 'questions' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-gray-900">
                    Vyberte otázky ({formData.selectedQuestions.length}/{questions.length})
                  </h3>
                  <div className="flex gap-2">
                    <button
                      onClick={selectAllQuestions}
                      className="px-3 py-1.5 text-sm border-2 border-[#E5A712] text-[#E5A712] rounded-lg hover:bg-[#E5A712]/10 transition-all font-bold"
                    >
                      Všetky
                    </button>
                    <button
                      onClick={deselectAllQuestions}
                      className="px-3 py-1.5 text-sm border-2 border-gray-300 text-gray-600 rounded-lg hover:bg-gray-50 transition-all font-bold"
                    >
                      Žiadna
                    </button>
                  </div>
                </div>

                {questions.length > 0 ? (
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {questions.map((question, idx) => (
                      <div
                        key={question.id}
                        onClick={() => toggleQuestion(question.id)}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                          formData.selectedQuestions.includes(question.id)
                            ? 'bg-[#E5A712]/10 border-[#E5A712]'
                            : 'bg-white border-gray-200 hover:border-[#E5A712]/50'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 ${
                            formData.selectedQuestions.includes(question.id)
                              ? 'bg-[#E5A712] border-[#E5A712]'
                              : 'bg-white border-gray-300'
                          }`}>
                            {formData.selectedQuestions.includes(question.id) ? (
                              <UserCheck className="w-4 h-4 text-black" />
                            ) : (
                              <span className="text-xs text-gray-400">{idx + 1}</span>
                            )}
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-800 leading-relaxed">{question.text}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
                    <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500">Žiadne otázky. Najprv pridajte otázky v Question Bank.</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="border-t-2 border-gray-200 p-6 sm:p-8 bg-gray-50 flex-shrink-0">
            <div className="flex flex-col sm:flex-row gap-3">
              {currentStep !== 'info' && (
                <button
                  onClick={() => {
                    const steps: Array<'info' | 'students' | 'questions'> = ['info', 'students', 'questions'];
                    const currentIndex = steps.indexOf(currentStep);
                    setCurrentStep(steps[currentIndex - 1]);
                  }}
                  className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-all"
                >
                  Späť
                </button>
              )}
              
              {currentStep === 'questions' ? (
                <button
                  onClick={saveGroup}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-[#E5A712] to-[#D4951A] text-black rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Save className="w-5 h-5" />
                  {editingGroup ? 'Uložiť zmeny' : 'Vytvoriť skupinu'}
                </button>
              ) : (
                <button
                  onClick={() => {
                    const steps: Array<'info' | 'students' | 'questions'> = ['info', 'students', 'questions'];
                    const currentIndex = steps.indexOf(currentStep);
                    setCurrentStep(steps[currentIndex + 1]);
                  }}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-[#E5A712] to-[#D4951A] text-black rounded-xl font-bold hover:shadow-lg transition-all"
                >
                  Ďalej
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Main View - List of Exam Groups
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-all flex-shrink-0"
            >
              <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6 text-gray-700" />
            </button>
            <div className="flex-1 min-w-0">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900">
                Skúškové skupiny 👥
              </h2>
            </div>
            <button
              onClick={startCreateGroup}
              className="px-4 py-2 sm:px-6 sm:py-3 bg-gradient-to-r from-[#E5A712] to-[#D4951A] text-black rounded-xl font-bold hover:shadow-lg transition-all flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline">Nová skupina</span>
              <span className="sm:hidden">Nová</span>
            </button>
          </div>
          <p className="text-sm sm:text-base text-gray-600">
            {examName} - Vytvorte skupiny študentov s rôznymi otázkami
          </p>
        </div>

        {/* Groups List */}
        {examGroups.length > 0 ? (
          <div className="space-y-4">
            {examGroups.map(group => {
              const students = allStudents.filter(s => group.studentIds.includes(s.id));
              const groupQuestions = questions.filter(q => group.questionIds.includes(q.id));

              return (
                <div key={group.id} className="bg-white rounded-xl border-2 border-gray-200 overflow-hidden shadow-sm">
                  <div className="p-6 bg-gradient-to-r from-gray-50 to-white">
                    <div className="flex flex-col sm:flex-row items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{group.name}</h3>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-[#E5A712]" />
                            <span>{students.length} študentov</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <MessageSquare className="w-4 h-4 text-[#E5A712]" />
                            <span>{groupQuestions.length} otázok</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <BookOpen className="w-4 h-4 text-[#E5A712]" />
                            <span>{new Date(group.examDate).toLocaleString('sk-SK')}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => startEditGroup(group)}
                          className="p-2 text-[#E5A712] hover:bg-[#E5A712]/10 rounded-lg transition-all"
                          title="Upraviť"
                        >
                          <Edit2 className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => deleteGroup(group.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                          title="Odstrániť"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Students Preview */}
                    <div className="mt-4 pt-4 border-t-2 border-gray-100">
                      <p className="text-sm font-bold text-gray-700 mb-3">Študenti v skupine:</p>
                      <div className="space-y-2">
                        {students.map(student => (
                          <div key={student.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-[#E5A712]/5 transition-all">
                            <div className="flex items-center gap-3 flex-1">
                              <div className="w-10 h-10 bg-[#E5A712] rounded-full flex items-center justify-center">
                                <span className="text-black font-bold text-sm">
                                  {student.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                                </span>
                              </div>
                              <div>
                                <p className="font-bold text-gray-900">{student.name}</p>
                                <p className="text-xs text-gray-600">{student.email}</p>
                              </div>
                            </div>
                            <button
                              onClick={() => setSelectedStudentId(student.id)}
                              className="px-3 py-1.5 bg-[#E5A712]/10 text-[#E5A712] rounded-lg hover:bg-[#E5A712]/20 transition-all flex items-center gap-2 font-bold text-sm"
                            >
                              <Eye className="w-4 h-4" />
                              <span className="hidden sm:inline">Detail</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Questions Preview */}
                    <div className="mt-4 pt-4 border-t-2 border-gray-100">
                      <p className="text-sm font-bold text-gray-700 mb-2">Pridelené otázky:</p>
                      <div className="space-y-1">
                        {groupQuestions.map((q, idx) => (
                          <div key={q.id} className="text-sm text-gray-700 p-2 bg-gray-50 rounded-lg">
                            <span className="font-bold text-[#E5A712] mr-2">{idx + 1}.</span>
                            {q.text}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-xl border-2 border-dashed border-gray-300">
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Žiadne skúškové skupiny</h3>
            <p className="text-gray-500 mb-6">Vytvorte prvú skupinu študentov pre túto skúšku.</p>
            <button
              onClick={startCreateGroup}
              className="px-6 py-3 bg-gradient-to-r from-[#E5A712] to-[#D4951A] text-black rounded-xl font-bold hover:shadow-lg transition-all inline-flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Vytvoriť prvú skupinu
            </button>
          </div>
        )}

        {/* Action Buttons */}
        {examGroups.length > 0 && (
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-6 border-t-2 border-gray-200">
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-all"
            >
              Zrušiť
            </button>
            <button
              onClick={handleSaveAll}
              className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-[#E5A712] to-[#D4951A] text-black rounded-xl font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              Uložiť všetky skupiny
            </button>
          </div>
        )}
      </div>

      {/* Student Detail View Overlay */}
      {selectedStudentId && (
        <StudentDetailView 
          studentId={selectedStudentId}
          onBack={() => setSelectedStudentId(null)}
        />
      )}
    </div>
  );
}
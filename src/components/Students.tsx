import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Search, Download, Users, GitBranch, Key, AlertTriangle, CheckCircle2, Activity, User, Eye, X, Save, Mail, Clock } from 'lucide-react';
import { ALL_STUDENTS, SharedStudent } from '../utils/students';
import StudentDetailView from './StudentDetailView';

interface ExtendedStudent extends SharedStudent {
  studentId: string;
  gitlabUsername?: string;
  hasGitlabToken: boolean;
  status: 'active' | 'inactive';
  ipcStatus: 'completed' | 'in-progress' | 'not-started' | 'analyzing';
  copymasterStatus: 'completed' | 'in-progress' | 'not-started' | 'analyzing';
  classicStatus: 'completed' | 'in-progress' | 'not-started';
  ipcScore?: number;
  copymasterScore?: number;
  classicScore?: number;
  flagged: boolean;
  flagReason?: string;
  completionRate: number;
}

const mockStudents: ExtendedStudent[] = ALL_STUDENTS.map((s, idx) => ({
  ...s,
  studentId: `S${287650 + idx}`,
  gitlabUsername: idx % 2 === 0 ? s.email.split('@')[0] : undefined,
  hasGitlabToken: idx % 3 === 0,
  status: 'active' as const,
  ipcStatus: idx % 4 === 0 ? 'completed' : idx % 4 === 1 ? 'in-progress' : 'not-started',
  copymasterStatus: idx % 3 === 0 ? 'completed' : idx % 3 === 1 ? 'in-progress' : 'not-started',
  classicStatus: idx % 5 === 0 ? 'completed' : idx % 5 === 1 ? 'in-progress' : 'not-started',
  ipcScore: idx % 4 === 0 ? 75 + (idx % 20) : undefined,
  copymasterScore: idx % 3 === 0 ? 80 + (idx % 15) : undefined,
  classicScore: idx % 5 === 0 ? 70 + (idx % 25) : undefined,
  flagged: idx % 7 === 0,
  flagReason: idx % 7 === 0 ? 'Needs review: inconsistent understanding.' : undefined,
  completionRate: idx % 8 === 0 ? 100 : idx % 8 === 1 ? 75 : idx % 8 === 2 ? 40 : 5,
}));

const StatusBadge = ({ status, score }: { status: string; score?: number }) => {
  const configs: Record<string, { bg: string; text: string; label: string }> = {
    'completed': { bg: 'bg-green-50 text-green-700 border-green-300', text: score ? `${score}%` : 'Done', label: 'Done' },
    'in-progress': { bg: 'bg-orange-50 text-orange-700 border-orange-300', text: 'In Progress', label: 'Active' },
    'analyzing': { bg: 'bg-amber-50 text-amber-700 border-amber-300', text: 'Analyzing', label: 'Analyzing' },
    'not-started': { bg: 'bg-gray-50 text-gray-600 border-gray-300', text: 'Not Started', label: 'Not Started' }
  };

  const config = configs[status] || configs['not-started'];
  return (
    <div className={`inline-flex items-center px-2 sm:px-3 py-1 rounded-lg border-2 text-xs font-bold ${config.bg}`}>
      {config.text}
    </div>
  );
};

export default function Students() {
  const [students, setStudents] = useState<ExtendedStudent[]>(mockStudents);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterLabGroup, setFilterLabGroup] = useState<string>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | 'flagged' | 'in-progress' | 'completed'>('all');
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [isCreating, setIsCreating] = useState(false);
  const [editingStudent, setEditingStudent] = useState<ExtendedStudent | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<ExtendedStudent | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    studentId: '',
    labGroup: 'Lab Group A',
    gitlabUsername: '',
  });

  const labGroups = Array.from(new Set(students.map(s => s.labGroup)));

  const filteredStudents = students.filter(student => {
    const matchesSearch = 
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesLabGroup = filterLabGroup === 'all' || student.labGroup === filterLabGroup;
    
    const matchesStatus = filterStatus === 'all' ||
      (filterStatus === 'flagged' && student.flagged) ||
      (filterStatus === 'in-progress' && (
        student.ipcStatus === 'in-progress' ||
        student.copymasterStatus === 'in-progress' ||
        student.classicStatus === 'in-progress'
      )) ||
      (filterStatus === 'completed' && 
        student.ipcStatus === 'completed' &&
        student.copymasterStatus === 'completed' &&
        student.classicStatus === 'completed');
    
    return matchesSearch && matchesLabGroup && matchesStatus;
  });

  const stats = {
    total: students.length,
    active: students.filter(s => s.status === 'active').length,
    withGitlab: students.filter(s => s.gitlabUsername).length,
    withToken: students.filter(s => s.hasGitlabToken).length,
    completed: students.filter(s => 
      s.ipcStatus === 'completed' && 
      s.copymasterStatus === 'completed' && 
      s.classicStatus === 'completed'
    ).length,
    inProgress: students.filter(s => 
      s.ipcStatus === 'in-progress' || 
      s.copymasterStatus === 'in-progress' || 
      s.classicStatus === 'in-progress'
    ).length,
    flagged: students.filter(s => s.flagged).length,
    averageCompletion: Math.round(
      students.reduce((sum, s) => sum + s.completionRate, 0) / students.length
    )
  };

  const startCreateStudent = () => {
    setFormData({ name: '', email: '', studentId: '', labGroup: 'Lab Group A', gitlabUsername: '' });
    setIsCreating(true);
    setEditingStudent(null);
  };

  const startEditStudent = (student: ExtendedStudent) => {
    setFormData({
      name: student.name,
      email: student.email,
      studentId: student.studentId,
      labGroup: student.labGroup,
      gitlabUsername: student.gitlabUsername || '',
    });
    setIsCreating(true);
    setEditingStudent(student);
  };

  const cancelForm = () => {
    setIsCreating(false);
    setEditingStudent(null);
  };

  const saveStudent = () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.studentId.trim()) {
      alert('Prosím vyplňte všetky povinné polia');
      return;
    }

    const studentData: ExtendedStudent = {
      id: editingStudent?.id || Date.now().toString(),
      name: formData.name,
      email: formData.email,
      studentId: formData.studentId,
      labGroup: formData.labGroup,
      gitlabUsername: formData.gitlabUsername || undefined,
      hasGitlabToken: editingStudent?.hasGitlabToken || false,
      status: editingStudent?.status || 'active',
      ipcStatus: editingStudent?.ipcStatus || 'not-started',
      copymasterStatus: editingStudent?.copymasterStatus || 'not-started',
      classicStatus: editingStudent?.classicStatus || 'not-started',
      ipcScore: editingStudent?.ipcScore,
      copymasterScore: editingStudent?.copymasterScore,
      classicScore: editingStudent?.classicScore,
      flagged: editingStudent?.flagged || false,
      flagReason: editingStudent?.flagReason,
      completionRate: editingStudent?.completionRate || 0,
    };

    if (editingStudent) {
      setStudents(prev => prev.map(s => s.id === editingStudent.id ? studentData : s));
    } else {
      setStudents(prev => [...prev, studentData]);
    }

    cancelForm();
  };

  const deleteStudent = (studentId: string) => {
    if (confirm('Naozaj chcete odstrániť tohto študenta?')) {
      setStudents(prev => prev.filter(s => s.id !== studentId));
      setSelectedStudents(prev => prev.filter(id => id !== studentId));
    }
  };

  const toggleStudentSelection = (studentId: string) => {
    setSelectedStudents(prev =>
      prev.includes(studentId) ? prev.filter(id => id !== studentId) : [...prev, studentId]
    );
  };

  const bulkAssignLabGroup = (labGroup: string) => {
    if (selectedStudents.length === 0) return;
    if (confirm(`Priradiť ${selectedStudents.length} študentov do ${labGroup}?`)) {
      setStudents(prev =>
        prev.map(s => selectedStudents.includes(s.id) ? { ...s, labGroup } : s)
      );
      setSelectedStudents([]);
    }
  };

  const handleExportCSV = () => {
    const csv = [
      ['Student ID', 'Name', 'Email', 'Lab Group', 'GitLab', 'IPC', 'CopyMaster', 'Classic'],
      ...filteredStudents.map(s => [
        s.studentId, s.name, s.email, s.labGroup, s.gitlabUsername || '',
        s.ipcScore || s.ipcStatus, s.copymasterScore || s.copymasterStatus,
        s.classicScore || s.classicStatus
      ])
    ].map(row => row.join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `students_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-1 sm:mb-2">
            Student Management 👥
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Komplexná správa študentov, lab groups, GitLab credentials a exam progress
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 xl:grid-cols-8 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="bg-gradient-to-br from-[#E5A712] to-[#D4951A] rounded-xl sm:rounded-2xl p-4 sm:p-5 text-black">
            <Users className="w-4 h-4 sm:w-5 sm:h-5 mb-2" />
            <p className="text-2xl sm:text-3xl font-bold">{stats.total}</p>
            <p className="text-xs sm:text-sm font-bold">Celkom</p>
          </div>
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border-2 border-gray-200">
            <User className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mb-2" />
            <p className="text-2xl sm:text-3xl font-bold">{stats.active}</p>
            <p className="text-xs sm:text-sm text-gray-600 font-bold">Aktívni</p>
          </div>
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border-2 border-gray-200">
            <GitBranch className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600 mb-2" />
            <p className="text-2xl sm:text-3xl font-bold">{stats.withGitlab}</p>
            <p className="text-xs sm:text-sm text-gray-600 font-bold">GitLab</p>
          </div>
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border-2 border-gray-200">
            <Key className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 mb-2" />
            <p className="text-2xl sm:text-3xl font-bold">{stats.withToken}</p>
            <p className="text-xs sm:text-sm text-gray-600 font-bold">Token</p>
          </div>
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border-2 border-gray-200">
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-green-600 mb-2" />
            <p className="text-2xl sm:text-3xl font-bold">{stats.completed}</p>
            <p className="text-xs sm:text-sm text-gray-600 font-bold">Done</p>
          </div>
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border-2 border-gray-200">
            <Activity className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600 mb-2" />
            <p className="text-2xl sm:text-3xl font-bold">{stats.inProgress}</p>
            <p className="text-xs sm:text-sm text-gray-600 font-bold">Active</p>
          </div>
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border-2 border-gray-200">
            <AlertTriangle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 mb-2" />
            <p className="text-2xl sm:text-3xl font-bold">{stats.flagged}</p>
            <p className="text-xs sm:text-sm text-gray-600 font-bold">Flagged</p>
          </div>
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border-2 border-gray-200">
            <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#E5A712] mb-2" />
            <p className="text-2xl sm:text-3xl font-bold">{stats.averageCompletion}%</p>
            <p className="text-xs sm:text-sm text-gray-600 font-bold">Avg %</p>
          </div>
        </div>

        {/* Actions Bar */}
        <div className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 border-2 border-gray-200 mb-6 sm:mb-8">
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="flex flex-col lg:flex-row gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 sm:w-5 sm:h-5" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search students..."
                  className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#E5A712] text-sm sm:text-base"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                <select
                  value={filterLabGroup}
                  onChange={(e) => setFilterLabGroup(e.target.value)}
                  className="flex-1 sm:flex-none px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#E5A712] font-bold text-sm sm:text-base"
                >
                  <option value="all">All Lab Groups</option>
                  {labGroups.map(group => (
                    <option key={group} value={group}>{group}</option>
                  ))}
                </select>

                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as any)}
                  className="flex-1 sm:flex-none px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#E5A712] font-bold text-sm sm:text-base"
                >
                  <option value="all">All Status</option>
                  <option value="flagged">Flagged</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <button
                onClick={handleExportCSV}
                className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-white border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition-all font-bold text-sm sm:text-base"
              >
                <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Export CSV</span>
              </button>

              <button
                onClick={() => setIsCreating(true)}
                className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-gradient-to-r from-[#E5A712] to-[#D4951A] text-black rounded-lg hover:shadow-lg transition-all font-bold text-sm sm:text-base"
              >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Add Student</span>
              </button>
            </div>
          </div>
        </div>

        {/* Students List */}
        <div className="space-y-4">
          {filteredStudents.map((student) => (
            <div key={student.id} className="bg-white border-2 border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition-all overflow-hidden">
              {/* Header */}
              <div className="p-4 bg-gradient-to-r from-[#E5A712]/5 to-[#D4951A]/5">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    checked={selectedStudents.includes(student.id)}
                    onChange={() => toggleStudentSelection(student.id)}
                    className="w-5 h-5 rounded border-2 border-gray-300 text-[#E5A712] mt-1 flex-shrink-0"
                  />
                  
                  <div className="w-12 h-12 bg-gradient-to-br from-[#E5A712] to-[#D4951A] rounded-xl flex items-center justify-center text-black font-bold flex-shrink-0">
                    {student.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-gray-900 mb-0.5">{student.name}</h3>
                        <p className="text-sm text-gray-600 truncate">{student.email}</p>
                      </div>
                      {student.flagged && (
                        <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0" />
                      )}
                    </div>
                  </div>

                  <div className="flex gap-1 flex-shrink-0">
                    <button
                      onClick={() => startEditStudent(student)}
                      className="p-2 text-[#E5A712] hover:bg-[#E5A712]/10 rounded-lg transition-all"
                      title="Upraviť"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteStudent(student.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                      title="Odstrániť"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Student Info */}
              <div className="px-4 py-3 border-b-2 border-gray-100">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                  <div className="flex items-center gap-1.5">
                    <span className="text-gray-500">ID:</span>
                    <span className="font-mono font-bold text-gray-900">{student.studentId}</span>
                  </div>
                  <span className="text-gray-300">•</span>
                  <div className="flex items-center gap-1.5">
                    <span className="px-2 py-0.5 bg-[#E5A712]/10 text-[#D4951A] rounded font-bold text-xs">
                      {student.labGroup}
                    </span>
                  </div>
                  {student.gitlabUsername && (
                    <>
                      <span className="text-gray-300">•</span>
                      <div className="flex items-center gap-1.5">
                        <GitBranch className="w-4 h-4 text-gray-500" />
                        <span className="text-gray-700 font-medium">{student.gitlabUsername}</span>
                        {student.hasGitlabToken && (
                          <Key className="w-3.5 h-3.5 text-green-600" />
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Exam Progress */}
              <div className="p-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-sm font-bold text-gray-700">IPC</span>
                    <StatusBadge status={student.ipcStatus} score={student.ipcScore} />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-sm font-bold text-gray-700">CopyMaster</span>
                    <StatusBadge status={student.copymasterStatus} score={student.copymasterScore} />
                  </div>
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <span className="text-sm font-bold text-gray-700">Classic</span>
                    <StatusBadge status={student.classicStatus} score={student.classicScore} />
                  </div>
                </div>

                {/* Completion & Actions */}
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex-1 bg-gray-200 rounded-full h-2.5">
                      <div
                        className="bg-gradient-to-r from-[#E5A712] to-[#D4951A] h-2.5 rounded-full transition-all"
                        style={{ width: `${student.completionRate}%` }}
                      />
                    </div>
                    <span className="text-sm font-bold text-gray-900 min-w-[3rem] text-right">{student.completionRate}%</span>
                  </div>
                  
                  <button
                    onClick={() => setSelectedStudent(student)}
                    className="w-full px-4 py-2.5 bg-gradient-to-r from-[#E5A712] to-[#D4951A] text-black rounded-lg font-bold hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Zobraziť detail</span>
                  </button>
                </div>

                {/* Flag Warning */}
                {student.flagged && (
                  <div className="mt-3 bg-amber-50 border-l-4 border-amber-400 rounded p-3">
                    <div className="flex gap-2">
                      <AlertTriangle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-amber-900">
                        <strong className="font-bold">Flagged:</strong> {student.flagReason}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create/Edit Modal */}
      {isCreating && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
            <div className="bg-gradient-to-r from-[#E5A712] to-[#D4951A] px-6 py-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-black">
                {editingStudent ? 'Upraviť študenta' : 'Nový študent'}
              </h2>
              <button onClick={cancelForm} className="p-2 hover:bg-black/10 rounded-lg">
                <X className="w-6 h-6 text-black" />
              </button>
            </div>

            <div className="p-6 space-y-6 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 180px)' }}>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Meno *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="Ján Novák"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5A712]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                  placeholder="jan.novak@tuke.sk"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5A712]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Student ID *</label>
                <input
                  type="text"
                  value={formData.studentId}
                  onChange={(e) => setFormData(prev => ({ ...prev, studentId: e.target.value }))}
                  placeholder="S287654"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5A712]"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Lab Group *</label>
                <select
                  value={formData.labGroup}
                  onChange={(e) => setFormData(prev => ({ ...prev, labGroup: e.target.value }))}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5A712] font-bold"
                >
                  <option value="Lab Group A">Lab Group A</option>
                  <option value="Lab Group B">Lab Group B</option>
                  <option value="Lab Group C">Lab Group C</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">GitLab Username</label>
                <input
                  type="text"
                  value={formData.gitlabUsername}
                  onChange={(e) => setFormData(prev => ({ ...prev, gitlabUsername: e.target.value }))}
                  placeholder="jan.novak"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#E5A712]"
                />
                <p className="mt-2 text-xs text-gray-500">Pre IPC a CopyMaster projekty</p>
              </div>
            </div>

            <div className="border-t-2 border-gray-200 p-6 bg-gray-50 flex gap-3">
              <button
                onClick={cancelForm}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-100"
              >
                Zrušiť
              </button>
              <button
                onClick={saveStudent}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-[#E5A712] to-[#D4951A] text-black rounded-xl font-bold hover:shadow-lg flex items-center justify-center gap-2"
              >
                <Save className="w-5 h-5" />
                {editingStudent ? 'Uložiť' : 'Pridať'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Detail Modal - Using StudentDetailView */}
      {selectedStudent && (
        <StudentDetailView 
          studentId={selectedStudent.id}
          onBack={() => setSelectedStudent(null)}
        />
      )}
    </div>
  );
}
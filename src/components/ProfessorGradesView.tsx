import React, { useState } from 'react';
import { 
  Download, 
  Filter, 
  Search, 
  Award, 
  TrendingUp, 
  TrendingDown,
  Users,
  FileSpreadsheet,
  Calendar,
  BarChart2,
  Eye,
  CheckCircle2,
  Clock,
  XCircle
} from 'lucide-react';
import StudentDetailView from './StudentDetailView';

interface StudentGrade {
  id: string;
  name: string;
  studentId: string;
  email: string;
  labGroup: string;
  ipcScore?: number;
  copymasterScore?: number;
  classicScore?: number;
  averageScore: number;
  finalGrade: string;
  submissionRate: number;
  lastActivity: string;
}

export default function ProfessorGradesView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterGroup, setFilterGroup] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'name' | 'average' | 'grade'>('average');
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  // Mock data
  const studentGrades: StudentGrade[] = [
    {
      id: '1',
      name: 'Ján Novák',
      studentId: 'S287650',
      email: 'jan.novak@tuke.sk',
      labGroup: 'Lab Group A',
      ipcScore: 92,
      copymasterScore: 88,
      classicScore: 95,
      averageScore: 91.7,
      finalGrade: 'A',
      submissionRate: 100,
      lastActivity: '2 hours ago'
    },
    {
      id: '2',
      name: 'Mária Kováčová',
      studentId: 'S287651',
      email: 'maria.kovacova@tuke.sk',
      labGroup: 'Lab Group A',
      ipcScore: 85,
      copymasterScore: 82,
      classicScore: 88,
      averageScore: 85,
      finalGrade: 'B',
      submissionRate: 100,
      lastActivity: '5 hours ago'
    },
    {
      id: '3',
      name: 'Peter Horváth',
      studentId: 'S287652',
      email: 'peter.horvath@tuke.sk',
      labGroup: 'Lab Group A',
      ipcScore: 78,
      copymasterScore: 75,
      classicScore: 80,
      averageScore: 77.7,
      finalGrade: 'C',
      submissionRate: 100,
      lastActivity: '1 day ago'
    },
    {
      id: '4',
      name: 'Alex Chen',
      studentId: 'S287653',
      email: 'alex.chen@tuke.sk',
      labGroup: 'Lab Group A',
      ipcScore: 65,
      copymasterScore: undefined,
      classicScore: 72,
      averageScore: 68.5,
      finalGrade: 'D',
      submissionRate: 67,
      lastActivity: '3 days ago'
    },
    {
      id: '5',
      name: 'Emma Schmidt',
      studentId: 'S287654',
      email: 'emma.schmidt@tuke.sk',
      labGroup: 'Lab Group B',
      ipcScore: 95,
      copymasterScore: 91,
      classicScore: 93,
      averageScore: 93,
      finalGrade: 'A',
      submissionRate: 100,
      lastActivity: '1 hour ago'
    },
    {
      id: '6',
      name: 'David Kim',
      studentId: 'S287655',
      email: 'david.kim@tuke.sk',
      labGroup: 'Lab Group B',
      ipcScore: 58,
      copymasterScore: 62,
      classicScore: undefined,
      averageScore: 60,
      finalGrade: 'D',
      submissionRate: 67,
      lastActivity: '2 days ago'
    },
    {
      id: '7',
      name: 'Lucia Mladá',
      studentId: 'S287656',
      email: 'lucia.mlada@tuke.sk',
      labGroup: 'Lab Group C',
      ipcScore: 88,
      copymasterScore: 85,
      classicScore: 90,
      averageScore: 87.7,
      finalGrade: 'B',
      submissionRate: 100,
      lastActivity: '4 hours ago'
    },
    {
      id: '8',
      name: 'Tomáš Starý',
      studentId: 'S287657',
      email: 'tomas.stary@tuke.sk',
      labGroup: 'Lab Group C',
      ipcScore: 72,
      copymasterScore: 70,
      classicScore: 75,
      averageScore: 72.3,
      finalGrade: 'C',
      submissionRate: 100,
      lastActivity: '6 hours ago'
    }
  ];

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A': return 'text-green-600 bg-green-100';
      case 'B': return 'text-[#E5A712] bg-[#E5A712]/10';
      case 'C': return 'text-orange-600 bg-orange-100';
      case 'D': return 'text-red-600 bg-red-100';
      case 'F': return 'text-red-700 bg-red-200';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getScoreColor = (score?: number) => {
    if (!score) return 'text-gray-400';
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-[#E5A712]';
    if (score >= 70) return 'text-orange-600';
    if (score >= 60) return 'text-red-600';
    return 'text-red-700';
  };

  const filteredStudents = studentGrades
    .filter(student => {
      const matchesSearch = 
        student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.studentId.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.email.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesGroup = filterGroup === 'all' || student.labGroup === filterGroup;
      
      return matchesSearch && matchesGroup;
    })
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      if (sortBy === 'average') return b.averageScore - a.averageScore;
      if (sortBy === 'grade') return a.finalGrade.localeCompare(b.finalGrade);
      return 0;
    });

  const exportToCSV = () => {
    const headers = ['Name', 'Student ID', 'Email', 'Lab Group', 'IPC', 'CopyMaster', 'Classic', 'Average', 'Grade'];
    const rows = filteredStudents.map(s => [
      s.name,
      s.studentId,
      s.email,
      s.labGroup,
      s.ipcScore ?? 'N/A',
      s.copymasterScore ?? 'N/A',
      s.classicScore ?? 'N/A',
      s.averageScore.toFixed(1),
      s.finalGrade
    ]);
    
    const csv = [headers, ...rows].map(row => row.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `os-grades-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
  };

  const stats = {
    totalStudents: studentGrades.length,
    averageScore: (studentGrades.reduce((sum, s) => sum + s.averageScore, 0) / studentGrades.length).toFixed(1),
    passRate: ((studentGrades.filter(s => s.finalGrade !== 'F').length / studentGrades.length) * 100).toFixed(0),
    completionRate: ((studentGrades.reduce((sum, s) => sum + s.submissionRate, 0) / studentGrades.length)).toFixed(0)
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-1 sm:mb-2">
            Student Grades & Reports
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Complete overview of all student performances and grades
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-6 h-6 sm:w-8 sm:h-8 text-[#E5A712]" />
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stats.totalStudents}</p>
            <p className="text-xs sm:text-sm text-gray-600 font-bold">Total Students</p>
          </div>

          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <BarChart2 className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600" />
              <Award className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stats.averageScore}%</p>
            <p className="text-xs sm:text-sm text-gray-600 font-bold">Average Score</p>
          </div>

          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <CheckCircle2 className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
              <TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-green-600" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stats.passRate}%</p>
            <p className="text-xs sm:text-sm text-gray-600 font-bold">Pass Rate</p>
          </div>

          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <FileSpreadsheet className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600" />
              <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stats.completionRate}%</p>
            <p className="text-xs sm:text-sm text-gray-600 font-bold">Completion Rate</p>
          </div>
        </div>

        {/* Filters & Actions */}
        <div className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 border-2 border-gray-200 shadow-sm mb-4 sm:mb-6">
          <div className="flex flex-col gap-3 sm:gap-4">
            {/* Search */}
            <div className="w-full">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by name, student ID, or email..."
                  className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#E5A712] text-sm sm:text-base"
                />
              </div>
            </div>

            {/* Filter & Actions Row */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <select
                value={filterGroup}
                onChange={(e) => setFilterGroup(e.target.value)}
                className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#E5A712] font-bold bg-white text-sm sm:text-base"
              >
                <option value="all">All Groups</option>
                <option value="Lab Group A">Lab Group A</option>
                <option value="Lab Group B">Lab Group B</option>
                <option value="Lab Group C">Lab Group C</option>
              </select>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#E5A712] font-bold bg-white text-sm sm:text-base"
              >
                <option value="average">Sort by Average</option>
                <option value="name">Sort by Name</option>
                <option value="grade">Sort by Grade</option>
              </select>

              {/* Export */}
              <button
                onClick={exportToCSV}
                className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-gradient-to-r from-[#E5A712] to-[#D4951A] text-black rounded-lg font-bold hover:shadow-lg transition-all whitespace-nowrap text-sm sm:text-base"
              >
                <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>
        </div>

        {/* Grades Table */}
        <div className="bg-white rounded-2xl border-2 border-gray-200 shadow-sm overflow-hidden">
          {/* Desktop Table */}
          <div className="hidden lg:block overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gradient-to-r from-gray-50 to-white border-b-2 border-gray-200">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Student</th>
                  <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Lab Group</th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-gray-900">IPC</th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-gray-900">CopyMaster</th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-gray-900">Classic</th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-gray-900">Average</th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-gray-900">Grade</th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-gray-900">Completion</th>
                  <th className="px-6 py-4 text-center text-sm font-bold text-gray-900">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-bold text-gray-900">{student.name}</p>
                        <p className="text-sm text-gray-600">{student.studentId}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-[#E5A712]/10 text-[#D4951A] rounded-lg font-bold text-sm">
                        {student.labGroup}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`text-lg font-bold ${getScoreColor(student.ipcScore)}`}>
                        {student.ipcScore ?? '-'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`text-lg font-bold ${getScoreColor(student.copymasterScore)}`}>
                        {student.copymasterScore ?? '-'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`text-lg font-bold ${getScoreColor(student.classicScore)}`}>
                        {student.classicScore ?? '-'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`text-xl font-bold ${getScoreColor(student.averageScore)}`}>
                        {student.averageScore.toFixed(1)}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-block px-4 py-2 rounded-lg font-bold text-lg ${getGradeColor(student.finalGrade)}`}>
                        {student.finalGrade}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-16 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-[#E5A712] h-2 rounded-full"
                            style={{ width: `${student.submissionRate}%` }}
                          />
                        </div>
                        <span className="text-sm font-bold text-gray-600">{student.submissionRate}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => setSelectedStudentId(student.id)}
                        className="p-2 text-[#E5A712] hover:bg-[#E5A712]/10 rounded-lg transition-all"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="lg:hidden divide-y divide-gray-200">
            {filteredStudents.map((student) => (
              <div key={student.id} className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-gray-900">{student.name}</h3>
                    <p className="text-sm text-gray-600">{student.studentId}</p>
                    <span className="inline-block mt-1 px-2 py-0.5 bg-[#E5A712]/10 text-[#D4951A] rounded text-xs font-bold">
                      {student.labGroup}
                    </span>
                  </div>
                  <span className={`px-3 py-1.5 rounded-lg font-bold text-lg ${getGradeColor(student.finalGrade)}`}>
                    {student.finalGrade}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <p className="text-xs text-gray-600 mb-1">IPC</p>
                    <p className={`font-bold ${getScoreColor(student.ipcScore)}`}>
                      {student.ipcScore ?? '-'}
                    </p>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <p className="text-xs text-gray-600 mb-1">Copy</p>
                    <p className={`font-bold ${getScoreColor(student.copymasterScore)}`}>
                      {student.copymasterScore ?? '-'}
                    </p>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <p className="text-xs text-gray-600 mb-1">Classic</p>
                    <p className={`font-bold ${getScoreColor(student.classicScore)}`}>
                      {student.classicScore ?? '-'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                  <div>
                    <p className="text-xs text-gray-600">Average</p>
                    <p className={`text-xl font-bold ${getScoreColor(student.averageScore)}`}>
                      {student.averageScore.toFixed(1)}%
                    </p>
                  </div>
                  <button 
                    onClick={() => setSelectedStudentId(student.id)}
                    className="px-4 py-2 bg-[#E5A712]/10 text-[#E5A712] rounded-lg font-bold text-sm"
                  >
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {filteredStudents.length === 0 && (
          <div className="text-center py-16">
            <FileSpreadsheet className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">No students found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Student Detail View */}
      {selectedStudentId && (
        <StudentDetailView 
          studentId={selectedStudentId}
          onBack={() => setSelectedStudentId(null)}
        />
      )}
    </div>
  );
}
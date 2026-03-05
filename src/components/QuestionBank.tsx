import React, { useState } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  Search,
  FileQuestion,
  Save,
  X,
  BookOpen,
  Layers,
  Tag,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

interface Question {
  id: string;
  text: string;
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
  topic: string;
  createdAt: string;
  usageCount: number;
}

export default function QuestionBank() {
  const [questions, setQuestions] = useState<Question[]>([
    {
      id: '1',
      text: 'Explain the difference between processes and threads in operating systems.',
      category: 'Processes & Threads',
      difficulty: 'medium',
      topic: 'Process Management',
      createdAt: '2026-01-15',
      usageCount: 12
    },
    {
      id: '2',
      text: 'What are the main differences between shared memory and message passing IPC?',
      category: 'IPC',
      difficulty: 'medium',
      topic: 'Inter-Process Communication',
      createdAt: '2026-01-18',
      usageCount: 8
    },
    {
      id: '3',
      text: 'Describe the producer-consumer problem and how semaphores can solve it.',
      category: 'Synchronization',
      difficulty: 'hard',
      topic: 'Semaphores',
      createdAt: '2026-01-20',
      usageCount: 15
    },
    {
      id: '4',
      text: 'What is a system call? Provide examples from Unix/Linux.',
      category: 'System Calls',
      difficulty: 'easy',
      topic: 'Operating System Interface',
      createdAt: '2026-01-22',
      usageCount: 20
    },
    {
      id: '5',
      text: 'Explain deadlock conditions and prevention strategies.',
      category: 'Deadlocks',
      difficulty: 'hard',
      topic: 'Resource Management',
      createdAt: '2026-01-25',
      usageCount: 10
    },
    {
      id: '6',
      text: 'What is virtual memory and how does paging work?',
      category: 'Memory Management',
      difficulty: 'medium',
      topic: 'Virtual Memory',
      createdAt: '2026-01-28',
      usageCount: 18
    },
    {
      id: '7',
      text: 'Describe the difference between preemptive and non-preemptive scheduling.',
      category: 'Scheduling',
      difficulty: 'easy',
      topic: 'CPU Scheduling',
      createdAt: '2026-02-01',
      usageCount: 14
    },
    {
      id: '8',
      text: 'Explain the readers-writers problem and potential solutions.',
      category: 'Synchronization',
      difficulty: 'hard',
      topic: 'Synchronization Problems',
      createdAt: '2026-02-05',
      usageCount: 6
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterDifficulty, setFilterDifficulty] = useState<string>('all');
  const [isAddingQuestion, setIsAddingQuestion] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);

  const [formData, setFormData] = useState({
    text: '',
    category: '',
    difficulty: 'medium' as 'easy' | 'medium' | 'hard',
    topic: ''
  });

  const categories = [...new Set(questions.map(q => q.category))];
  const topics = [...new Set(questions.map(q => q.topic))];

  const filteredQuestions = questions.filter(q => {
    const matchesSearch = q.text.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         q.topic.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = filterCategory === 'all' || q.category === filterCategory;
    const matchesDifficulty = filterDifficulty === 'all' || q.difficulty === filterDifficulty;
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const handleAddQuestion = () => {
    if (!formData.text || !formData.category || !formData.topic) {
      return;
    }

    const newQuestion: Question = {
      id: Date.now().toString(),
      text: formData.text,
      category: formData.category,
      difficulty: formData.difficulty,
      topic: formData.topic,
      createdAt: new Date().toISOString().split('T')[0],
      usageCount: 0
    };

    setQuestions([newQuestion, ...questions]);
    setFormData({ text: '', category: '', difficulty: 'medium', topic: '' });
    setIsAddingQuestion(false);
  };

  const handleUpdateQuestion = () => {
    if (!editingQuestion || !formData.text || !formData.category || !formData.topic) {
      return;
    }

    setQuestions(questions.map(q => 
      q.id === editingQuestion.id 
        ? { ...q, text: formData.text, category: formData.category, difficulty: formData.difficulty, topic: formData.topic }
        : q
    ));
    
    setEditingQuestion(null);
    setFormData({ text: '', category: '', difficulty: 'medium', topic: '' });
  };

  const handleDeleteQuestion = (id: string) => {
    if (confirm('Are you sure you want to delete this question?')) {
      setQuestions(questions.filter(q => q.id !== id));
    }
  };

  const startEdit = (question: Question) => {
    setEditingQuestion(question);
    setFormData({
      text: question.text,
      category: question.category,
      difficulty: question.difficulty,
      topic: question.topic
    });
    setIsAddingQuestion(false);
  };

  const cancelForm = () => {
    setIsAddingQuestion(false);
    setEditingQuestion(null);
    setFormData({ text: '', category: '', difficulty: 'medium', topic: '' });
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-700';
      case 'medium': return 'bg-orange-100 text-orange-700';
      case 'hard': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const stats = {
    total: questions.length,
    easy: questions.filter(q => q.difficulty === 'easy').length,
    medium: questions.filter(q => q.difficulty === 'medium').length,
    hard: questions.filter(q => q.difficulty === 'hard').length,
    categories: categories.length
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-3 sm:p-4 md:p-6 lg:p-8">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-1 sm:mb-2">
            Question Bank Management
          </h1>
          <p className="text-sm sm:text-base text-gray-600">
            Create and manage questions for Classic oral examinations
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border-2 border-gray-200">
            <div className="flex items-center gap-2 mb-2">
              <FileQuestion className="w-4 h-4 sm:w-5 sm:h-5 text-[#E5A712]" />
              <p className="text-xs sm:text-sm text-gray-600 font-bold">Total</p>
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900">{stats.total}</p>
          </div>
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border-2 border-green-200">
            <p className="text-xs sm:text-sm text-gray-600 font-bold mb-2">Easy</p>
            <p className="text-2xl sm:text-3xl font-bold text-green-600">{stats.easy}</p>
          </div>
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border-2 border-orange-200">
            <p className="text-xs sm:text-sm text-gray-600 font-bold mb-2">Medium</p>
            <p className="text-2xl sm:text-3xl font-bold text-orange-600">{stats.medium}</p>
          </div>
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border-2 border-red-200">
            <p className="text-xs sm:text-sm text-gray-600 font-bold mb-2">Hard</p>
            <p className="text-2xl sm:text-3xl font-bold text-red-600">{stats.hard}</p>
          </div>
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-5 border-2 border-blue-200 col-span-2 sm:col-span-1">
            <div className="flex items-center gap-2 mb-2">
              <Layers className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
              <p className="text-xs sm:text-sm text-gray-600 font-bold">Categories</p>
            </div>
            <p className="text-2xl sm:text-3xl font-bold text-blue-600">{stats.categories}</p>
          </div>
        </div>

        {/* Add/Edit Form */}
        {(isAddingQuestion || editingQuestion) && (
          <div className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-[#E5A712] shadow-lg mb-4 sm:mb-6">
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                {editingQuestion ? 'Edit Question' : 'Add New Question'}
              </h2>
              <button
                onClick={cancelForm}
                className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-all"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <div>
                <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-2">
                  Question Text
                </label>
                <textarea
                  value={formData.text}
                  onChange={(e) => setFormData({ ...formData, text: e.target.value })}
                  placeholder="Enter your question here..."
                  rows={4}
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#E5A712] resize-none text-sm sm:text-base"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-2">
                    Category
                  </label>
                  <input
                    type="text"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="e.g., IPC, Processes"
                    list="categories-list"
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#E5A712] text-sm sm:text-base"
                  />
                  <datalist id="categories-list">
                    {categories.map(cat => (
                      <option key={cat} value={cat} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-2">
                    Difficulty
                  </label>
                  <select
                    value={formData.difficulty}
                    onChange={(e) => setFormData({ ...formData, difficulty: e.target.value as any })}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#E5A712] font-bold text-sm sm:text-base"
                  >
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-bold text-gray-700 mb-2">
                    Topic
                  </label>
                  <input
                    type="text"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    placeholder="e.g., Semaphores"
                    list="topics-list"
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#E5A712] text-sm sm:text-base"
                  />
                  <datalist id="topics-list">
                    {topics.map(topic => (
                      <option key={topic} value={topic} />
                    ))}
                  </datalist>
                </div>
              </div>

              <button
                onClick={editingQuestion ? handleUpdateQuestion : handleAddQuestion}
                disabled={!formData.text || !formData.category || !formData.topic}
                className="w-full px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-[#E5A712] to-[#D4951A] text-black rounded-lg font-bold hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm sm:text-base"
              >
                <Save className="w-4 h-4 sm:w-5 sm:h-5" />
                {editingQuestion ? 'Update Question' : 'Add Question'}
              </button>
            </div>
          </div>
        )}

        {/* Filters & Search */}
        <div className="bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 md:p-6 border-2 border-gray-200 shadow-sm mb-4 sm:mb-6">
          <div className="flex flex-col gap-3 sm:gap-4">
            <div className="w-full">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search questions..."
                  className="w-full pl-9 sm:pl-10 pr-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#E5A712] text-sm sm:text-base"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#E5A712] font-bold bg-white text-sm sm:text-base"
              >
                <option value="all">All Categories</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <select
                value={filterDifficulty}
                onChange={(e) => setFilterDifficulty(e.target.value)}
                className="flex-1 px-3 sm:px-4 py-2 sm:py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#E5A712] font-bold bg-white text-sm sm:text-base"
              >
                <option value="all">All Difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>

              {!isAddingQuestion && !editingQuestion && (
                <button
                  onClick={() => setIsAddingQuestion(true)}
                  className="flex items-center justify-center gap-2 px-3 sm:px-4 py-2 sm:py-3 bg-gradient-to-r from-[#E5A712] to-[#D4951A] text-black rounded-lg font-bold hover:shadow-lg transition-all whitespace-nowrap text-sm sm:text-base"
                >
                  <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span>Add Question</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Questions List */}
        <div className="space-y-3 sm:space-y-4">
          {filteredQuestions.map((question) => (
            <div
              key={question.id}
              className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 border-2 border-gray-200 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-[#E5A712] to-[#D4951A] rounded-lg sm:rounded-xl flex items-center justify-center flex-shrink-0">
                  <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-black" />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-sm sm:text-base lg:text-lg text-gray-900 mb-2 sm:mb-3">{question.text}</p>

                  <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-2 sm:mb-3">
                    <span className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg font-bold text-xs sm:text-sm ${getDifficultyColor(question.difficulty)}`}>
                      {question.difficulty.toUpperCase()}
                    </span>
                    <span className="px-2 sm:px-3 py-0.5 sm:py-1 bg-[#E5A712]/10 text-[#D4951A] rounded-lg font-bold text-xs sm:text-sm">
                      {question.category}
                    </span>
                    <span className="px-2 sm:px-3 py-0.5 sm:py-1 bg-blue-50 text-blue-700 rounded-lg font-bold text-xs sm:text-sm flex items-center gap-1">
                      <Tag className="w-3 h-3" />
                      {question.topic}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0">
                    <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-600">
                      <span>Created: {question.createdAt}</span>
                      <span className="hidden sm:inline">•</span>
                      <span>Used {question.usageCount} times</span>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => startEdit(question)}
                        className="p-1.5 sm:p-2 text-[#E5A712] hover:bg-[#E5A712]/10 rounded-lg transition-all"
                      >
                        <Edit2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteQuestion(question.id)}
                        className="p-1.5 sm:p-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
                      >
                        <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredQuestions.length === 0 && (
          <div className="text-center py-12 sm:py-16 bg-white rounded-xl sm:rounded-2xl border-2 border-gray-200">
            <FileQuestion className="w-12 h-12 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-3 sm:mb-4" />
            <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-1 sm:mb-2">No questions found</h3>
            <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6">Try adjusting your search or filters</p>
            {!isAddingQuestion && !editingQuestion && (
              <button
                onClick={() => setIsAddingQuestion(true)}
                className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gradient-to-r from-[#E5A712] to-[#D4951A] text-black rounded-lg font-bold hover:shadow-lg transition-all text-sm sm:text-base"
              >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
                Add Your First Question
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
import React from 'react';
import { RouterProvider } from 'react-router';
import { router } from './routes';

// Re-export types for backward compatibility
export type { ExamMode, UserRole, ExamState, Question, Answer } from './components/MainApp';

export default function App() {
  return <RouterProvider router={router} />;
}
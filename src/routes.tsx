import React, { Suspense } from 'react';
import { createBrowserRouter } from 'react-router';
import MainApp from './components/MainApp';
import NotFound from './components/NotFound';
import LoadingPage from './components/LoadingPage';

// Príklad lazy loading komponentov (odkomentujte ak chcete použiť):
// const MainApp = React.lazy(() => import('./components/MainApp'));
// const ExamManagement = React.lazy(() => import('./components/ExamManagement'));

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainApp />,
    // Ak používate lazy loading, wrap element v Suspense:
    // element: (
    //   <Suspense fallback={<LoadingPage message="Načítava sa aplikácia..." />}>
    //     <MainApp />
    //   </Suspense>
    // ),
  },
  // Príklad dodatočných routes s loading state:
  // {
  //   path: '/exams',
  //   element: (
  //     <Suspense fallback={<LoadingPage message="Načítavajú sa skúšky..." />}>
  //       <ExamManagement />
  //     </Suspense>
  //   ),
  // },
  {
    path: '*',
    element: <NotFound />,
  },
]);
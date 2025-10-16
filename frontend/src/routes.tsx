import { createBrowserRouter } from 'react-router-dom';
import { DashboardPage } from './pages/DashboardPage';
import { ImportListPage } from './pages/ImportListPage';
import { ImportDetailPage } from './pages/ImportDetailPage';
import { ImportWizardPage } from './pages/ImportWizardPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <DashboardPage />,
  },
  {
    path: '/imports',
    element: <ImportListPage />,
  },
  {
    path: '/imports/:id',
    element: <ImportDetailPage />,
  },
  {
    path: '/imports/new',
    element: <ImportWizardPage />,
  },
]);

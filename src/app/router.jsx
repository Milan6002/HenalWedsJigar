import { createBrowserRouter, Navigate } from 'react-router-dom';
import InvitationPage from '../pages/InvitationPage';
import NotFoundPage from '../pages/NotFoundPage';
import AdminLoginPage from '../pages/admin/AdminLoginPage';
import DashboardPage from '../pages/admin/DashboardPage';
import ContentEditorPage from '../pages/admin/ContentEditorPage';
import EventsPage from '../pages/admin/EventsPage';
import GalleryPage from '../pages/admin/GalleryPage';
import RsvpsPage from '../pages/admin/RsvpsPage';
import SettingsPage from '../pages/admin/SettingsPage';
import ProtectedRoute from './ProtectedRoute';
import AdminLayout from '../components/layout/AdminLayout';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <InvitationPage />,
  },
  {
    path: '/admin/login',
    element: <AdminLoginPage />,
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute>
        <AdminLayout />
      </ProtectedRoute>
    ),
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: 'content',
        element: <ContentEditorPage />,
      },
      {
        path: 'events',
        element: <EventsPage />,
      },
      {
        path: 'gallery',
        element: <GalleryPage />,
      },
      {
        path: 'rsvps',
        element: <RsvpsPage />,
      },
      {
        path: 'settings',
        element: <SettingsPage />,
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
], {
  basename: import.meta.env.BASE_URL,
});

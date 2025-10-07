import React, { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { EventProvider } from './contexts/EventContext';
import { VenueProvider } from './contexts/VenueContext';
import { ToastProvider } from './contexts/ToastContext';
import Header from './components/common/Header';
import Toast from './components/common/Toast';
import LoginForm from './components/auth/LoginForm';
import AdminLoginForm from './components/auth/AdminLoginForm';
import EventList from './components/events/EventList';
import CreateEventForm from './components/events/CreateEventForm';
import StudentDashboard from './components/dashboard/StudentDashboard';
import OrganizerDashboard from './components/dashboard/OrganizerDashboard';
import AdminDashboard from './components/dashboard/AdminDashboard';
import { useAuth } from './contexts/AuthContext';
import { useEvents } from './contexts/EventContext';
import { ClubProvider } from './contexts/ClubContext';
import ClubList from './components/clubs/ClubList';
import ClubProfilePage from './components/clubs/ClubProfilePage';

const AppContent: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedClubId, setSelectedClubId] = useState<string | null>(null);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const { events } = useEvents();

  const renderContent = () => {
    if (!isAuthenticated) {
      if (showAdminLogin) {
        return <AdminLoginForm onLoginSuccess={() => setCurrentPage('admin-dashboard')} />;
      }
      return <LoginForm onPageChange={setCurrentPage} onShowAdminLogin={() => setShowAdminLogin(true)} />;
    }

    switch (currentPage) {
      case 'admin-dashboard':
        return <AdminDashboard />;
      case 'student-dashboard':
        return <StudentDashboard />;
      case 'organizer-dashboard':
        return <OrganizerDashboard onCreateEvent={() => setCurrentPage('create-event')} />;
      case 'create-event':
        return <CreateEventForm onBack={() => setCurrentPage('organizer-dashboard')} />;
      case 'clubs':
        return selectedClubId ? (
          <ClubProfilePage clubId={selectedClubId} onBack={() => setSelectedClubId(null)} />
        ) : (
          <ClubList onSelect={(id) => setSelectedClubId(id)} />
        );
      default:
        return <EventList events={events} />;
    }
  };

  if (!isAuthenticated) {
    return (
      <>
        {renderContent()}
        <Toast />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>
      <Toast />
    </div>
  );
};

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <EventProvider>
          <VenueProvider>
            <ClubProvider>
              <AppContent />
            </ClubProvider>
          </VenueProvider>
        </EventProvider>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
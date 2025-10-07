import React from 'react';
import { Calendar, User, LogOut, Settings, BookOpen, Shield } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface HeaderProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, onPageChange }) => {
  const { user, logout, isAuthenticated } = useAuth();

  const getPageTitle = () => {
    switch (currentPage) {
      case 'home':
        return 'Events';
      case 'admin-dashboard':
        return 'Admin Panel';
      case 'student-dashboard':
        return 'My Registrations';
      case 'organizer-dashboard':
        return 'Event Management';
      case 'create-event':
        return 'Create Event';
      case 'clubs':
        return 'Clubs & Departments';
      default:
        return 'College Events';
    }
  };

  return (
    <header className="bg-[#002147] shadow-sm border-b border-[#FFD700]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center h-auto md:h-20 py-2 md:py-0">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              {/* Logo removed */}
              <div>
                <h1 className="text-2xl font-bold text-[#FFD700] leading-tight">Kongu Engineering College (KEC)</h1>
                <span className="block text-xs text-[#FFD700] font-medium tracking-wide">Empowering Innovation through Events</span>
              </div>
            </div>
            <div className="hidden md:block ml-6">
              <h2 className="text-lg font-medium text-white">{getPageTitle()}</h2>
            </div>
          </div>

          <nav className="flex items-center space-x-4 mt-4 md:mt-0">
            {isAuthenticated ? (
              <>
                <button
                  onClick={() => onPageChange('home')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === 'home'
                      ? 'bg-[#FFD700] text-[#002147]'
                      : 'text-white hover:text-[#FFD700] hover:bg-[#002147] border border-[#FFD700]'
                  }`}
                >
                  <BookOpen className="w-4 h-4 inline mr-2" />
                  Events
                </button>

                <button
                  onClick={() => onPageChange('clubs')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    currentPage === 'clubs'
                      ? 'bg-[#FFD700] text-[#002147]'
                      : 'text-white hover:text-[#FFD700] hover:bg-[#002147] border border-[#FFD700]'
                  }`}
                >
                  Clubs
                </button>

                {user?.role === 'admin' ? (
                  <button
                    onClick={() => onPageChange('admin-dashboard')}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentPage === 'admin-dashboard'
                        ? 'bg-[#FFD700] text-[#002147]'
                        : 'text-white hover:text-[#FFD700] hover:bg-[#002147] border border-[#FFD700]'
                    }`}
                  >
                    <Shield className="w-4 h-4 inline mr-2" />
                    Admin Panel
                  </button>
                ) : user?.role === 'student' ? (
                  <button
                    onClick={() => onPageChange('student-dashboard')}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentPage === 'student-dashboard'
                        ? 'bg-[#FFD700] text-[#002147]'
                        : 'text-white hover:text-[#FFD700] hover:bg-[#002147] border border-[#FFD700]'
                    }`}
                  >
                    <User className="w-4 h-4 inline mr-2" />
                    Dashboard
                  </button>
                ) : (
                  <button
                    onClick={() => onPageChange('organizer-dashboard')}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      currentPage === 'organizer-dashboard'
                        ? 'bg-[#FFD700] text-[#002147]'
                        : 'text-white hover:text-[#FFD700] hover:bg-[#002147] border border-[#FFD700]'
                    }`}
                  >
                    <Settings className="w-4 h-4 inline mr-2" />
                    Dashboard
                  </button>
                )}

                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <p className="text-sm font-medium text-[#FFD700]">{user?.name}</p>
                    <p className="text-xs text-[#FFD700] capitalize">{user?.role}</p>
                  </div>
                  <button
                    onClick={logout}
                    className="p-2 text-[#FFD700] hover:text-[#002147] hover:bg-[#FFD700] rounded-md transition-colors"
                    title="Logout"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </>
            ) : (
              <button
                onClick={() => onPageChange('login')}
                className="bg-[#FFD700] text-[#002147] px-4 py-2 rounded-md text-sm font-medium hover:bg-[#002147] hover:text-[#FFD700] border border-[#FFD700] transition-colors"
              >
                Login
              </button>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
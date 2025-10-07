import React, { useState } from 'react';
import { Calendar, Mail, Lock, User, Users } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';

interface LoginFormProps {
  onPageChange: (page: string) => void;
  onShowAdminLogin: () => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onPageChange, onShowAdminLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [role, setRole] = useState<'student' | 'organizer' | 'admin'>('student');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    department: '',
    rollNumber: '',
  });

  const { login, register } = useAuth();
  const { addToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isLogin) {
      const success = await login(formData.email, formData.password, role);
      if (success) {
        addToast('Welcome back!', 'success');
        onPageChange('home');
      } else {
        addToast('Invalid credentials. Please try again.', 'error');
      }
    } else {
      if (role === 'student' && (!formData.department || !formData.rollNumber)) {
        addToast('Please fill in all required fields for student registration.', 'error');
        return;
      }

      const userData = {
        name: formData.name,
        email: formData.email,
        role,
        ...(role === 'student' && {
          department: formData.department,
          rollNumber: formData.rollNumber,
        }),
      };

      const success = await register(userData, formData.password);
      if (success) {
        addToast('Account created successfully!', 'success');
        onPageChange('home');
      } else {
        addToast('Email already exists. Please try a different email.', 'error');
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#002147] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="mt-2 text-2xl font-bold text-[#FFD700]">Kongu Engineering College (KEC)</h2>
          <p className="text-xs text-[#FFD700] font-medium tracking-wide mb-2">Empowering Innovation through Events</p>
          <h3 className="text-xl font-semibold text-white mb-1">KEC Event Management Portal</h3>
          <p className="mt-1 text-sm text-[#FFD700]">
            {isLogin ? 'Sign in to your account' : 'Create your account'}
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="bg-white p-8 rounded-xl shadow-lg border-2 border-[#FFD700]">
            {/* Role Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                I am a:
              </label>
              <div className="flex space-x-4">
                <button
                  type="button"
                  onClick={() => setRole('student')}
                  className={`flex-1 flex items-center justify-center px-4 py-3 rounded-lg border-2 transition-all ${
                    role === 'student'
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-600'
                  }`}
                >
                  <User className="w-5 h-5 mr-2" />
                  Student
                </button>
                <button
                  type="button"
                  onClick={() => setRole('organizer')}
                  className={`flex-1 flex items-center justify-center px-4 py-3 rounded-lg border-2 transition-all ${
                    role === 'organizer'
                      ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-600'
                  }`}
                >
                  <Users className="w-5 h-5 mr-2" />
                  Organizer
                </button>
                <button
                  type="button"
                  onClick={() => setRole('admin')}
                  className={`flex-1 flex items-center justify-center px-4 py-3 rounded-lg border-2 transition-all ${
                    role === 'admin'
                      ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-600'
                  }`}
                >
                  <Lock className="w-5 h-5 mr-2" />
                  Admin
                </button>
              </div>
            </div>

            <div className="space-y-4">
              {!isLogin && (
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    placeholder="Enter your full name"
                  />
                </div>
              )}

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    id="password"
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    placeholder="Enter your password"
                  />
                </div>
              </div>

              {!isLogin && role === 'student' && (
                <>
                  <div>
                    <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-1">
                      Department
                    </label>
                    <select
                      id="department"
                      required
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                    >
                      <option value="">Select Department</option>
                      <option value="Computer Science">Computer Science</option>
                      <option value="Information Technology">Information Technology</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Mechanical">Mechanical</option>
                      <option value="Civil">Civil</option>
                      <option value="Electrical">Electrical</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="rollNumber" className="block text-sm font-medium text-gray-700 mb-1">
                      Roll Number
                    </label>
                    <input
                      id="rollNumber"
                      type="text"
                      required
                      value={formData.rollNumber}
                      onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
                      placeholder="Enter your roll number"
                    />
                  </div>
                </>
              )}
            </div>

            <button
              type="submit"
              className="w-full mt-6 bg-[#FFD700] text-[#002147] py-2 px-4 rounded-lg font-bold hover:bg-[#002147] hover:text-[#FFD700] border-2 border-[#FFD700] transition-all duration-200 shadow-lg"
            >
              {isLogin ? 'Sign In' : 'Create Account'}
            </button>

            <div className="mt-4 text-center space-y-2">
              <button
                type="button"
                onClick={() => setIsLogin(!isLogin)}
                className="text-sm text-[#002147] hover:text-[#FFD700] font-medium"
              >
                {isLogin ? "Don't have an account? Sign up" : 'Already have an account? Sign in'}
              </button>
              
              <div className="border-t border-gray-200 pt-4">
                <button
                  type="button"
                  onClick={onShowAdminLogin}
                  className="w-full bg-[#002147] text-[#FFD700] py-2 px-4 rounded-lg font-bold hover:bg-[#FFD700] hover:text-[#002147] border-2 border-[#002147] transition-all duration-200 shadow-lg flex items-center justify-center"
                >
                  <Lock className="w-4 h-4 mr-2" />
                  Admin Login
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
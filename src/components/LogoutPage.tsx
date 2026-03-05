import React from 'react';
import { Home, Code2, Shield, CheckCircle } from 'lucide-react';

interface LogoutPageProps {
  userName: string;
  onBackToHome: () => void;
}

export default function LogoutPage({ userName, onBackToHome }: LogoutPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E5A712]/10 via-white to-[#D4951A]/10 relative overflow-hidden">
      {/* Animated background elements - same as WelcomePage */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[#E5A712]/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-[#D4951A]/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-20 left-1/2 w-72 h-72 bg-[#E5A712]/20 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6">
        <div className="max-w-2xl w-full">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16 animate-fade-in">
            <div className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-br from-[#E5A712] to-[#D4951A] rounded-2xl shadow-2xl mb-6 transform hover:scale-110 transition-transform">
              <Code2 className="w-8 h-8 sm:w-10 sm:h-10 text-black" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Operating Systems Platform
            </h1>
            <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-gray-500">
              <Shield className="w-4 h-4" />
              <span>Technical University of Košice</span>
            </div>
          </div>

          {/* Main Card */}
          <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-8 sm:p-12 animate-fade-in animation-delay-200">
            {/* Success Icon */}
            <div className="flex justify-center mb-6 sm:mb-8">
              <div className="relative">
                <div className="absolute inset-0 w-20 h-20 sm:w-24 sm:h-24 bg-green-500/20 rounded-full animate-ping"></div>
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl shadow-lg flex items-center justify-center">
                  <CheckCircle className="w-10 h-10 sm:w-12 sm:h-12 text-white" strokeWidth={2.5} />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="text-center space-y-4 sm:space-y-6 mb-8">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">
                  Successfully Logged Out
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-[#E5A712] to-[#D4951A] mx-auto rounded-full"></div>
              </div>

              <div className="space-y-2 sm:space-y-3">
                <p className="text-lg sm:text-xl text-gray-700">
                  Goodbye, <span className="font-bold text-[#E5A712]">{userName}</span>! 👋
                </p>
                <p className="text-sm sm:text-base text-gray-600 max-w-lg mx-auto leading-relaxed">
                  Your session has been securely ended. Thank you for using the Operating Systems Platform.
                </p>
              </div>
            </div>

            {/* Action Button */}
            <div className="space-y-4">
              <button
                onClick={onBackToHome}
                className="w-full px-8 py-4 bg-gradient-to-r from-[#E5A712] to-[#D4951A] text-black rounded-xl font-bold hover:shadow-lg transform hover:scale-105 transition-all flex items-center justify-center gap-3 text-base sm:text-lg"
              >
                <Home className="w-5 h-5 sm:w-6 sm:h-6" />
                Return to Home Page
              </button>

              <div className="text-center pt-4 border-t-2 border-gray-200">
                <p className="text-sm text-gray-500">
                  Protected by Tukey Auth • <a href="#" className="text-[#E5A712] hover:underline font-semibold">Need help?</a>
                </p>
              </div>
            </div>
          </div>

          {/* Footer Badge */}
          <div className="mt-8 text-center animate-fade-in animation-delay-400">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/70 backdrop-blur rounded-xl border-2 border-gray-200 shadow-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <p className="text-xs sm:text-sm text-gray-600">
                Session ended successfully
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .animation-delay-200 {
          animation-delay: 200ms;
        }
        .animation-delay-400 {
          animation-delay: 400ms;
        }
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out;
        }
      `}</style>
    </div>
  );
}
import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingPageProps {
  message?: string;
}

export default function LoadingPage({ message = 'Načítava sa...' }: LoadingPageProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Animated TUKE Gold Spinner */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            {/* Outer ring */}
            <div className="absolute inset-0 bg-[#E5A712] rounded-full opacity-20 animate-ping"></div>
            
            {/* Main spinner container */}
            <div className="relative bg-[#E5A712] rounded-full p-6">
              <Loader2 className="w-16 h-16 text-white animate-spin" />
            </div>
          </div>
        </div>

        {/* Loading Message */}
        <h2 className="text-2xl font-semibold text-black mb-3">
          {message}
        </h2>

        {/* Loading Dots Animation */}
        <div className="flex justify-center gap-2 mb-8">
          <div className="w-2 h-2 bg-[#E5A712] rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-2 h-2 bg-[#D4951A] rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-2 h-2 bg-[#E5A712] rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-200 rounded-full h-2 mb-8 overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#E5A712] to-[#D4951A] rounded-full animate-pulse"></div>
        </div>

        {/* Platform Info */}
        <div className="mt-12 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Operating Systems Platform
            <br />
            Technická univerzita v Košiciach
          </p>
        </div>
      </div>
    </div>
  );
}

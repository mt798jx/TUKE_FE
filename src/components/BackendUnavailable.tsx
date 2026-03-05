import React, { useEffect, useState } from 'react';
import { WifiOff, RefreshCw, Server } from 'lucide-react';
import { Button } from './ui/button';

interface BackendUnavailableProps {
  onRetry: () => void;
  isRetrying?: boolean;
}

export default function BackendUnavailable({ onRetry, isRetrying = false }: BackendUnavailableProps) {
  const [dots, setDots] = useState('');

  // Animated dots for "checking" message
  useEffect(() => {
    if (!isRetrying) {
      setDots('');
      return;
    }

    const interval = setInterval(() => {
      setDots(prev => (prev.length >= 3 ? '' : prev + '.'));
    }, 500);

    return () => clearInterval(interval);
  }, [isRetrying]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* Icon with animation */}
        <div className="flex justify-center mb-6">
          <div className="relative">
            {isRetrying && (
              <div className="absolute inset-0 bg-[#E5A712] rounded-full opacity-20 animate-ping"></div>
            )}
            <div className={`relative bg-red-500 rounded-full p-6 ${isRetrying ? 'animate-pulse' : ''}`}>
              <WifiOff className="w-16 h-16 text-white" />
            </div>
          </div>
        </div>

        {/* Error Code */}
        <div className="flex items-center justify-center gap-2 mb-4">
          <Server className="w-8 h-8 text-gray-400" />
          <h1 className="text-6xl font-bold text-black">503</h1>
        </div>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-black mb-3">
          Backend nie je dostupný
        </h2>

        {/* Description */}
        <p className="text-gray-600 mb-6">
          Serverová aplikácia momentálne nereaguje. Kontrola spojenia prebieha automaticky každých 5 sekúnd.
        </p>

        {/* Status Message */}
        {isRetrying && (
          <div className="mb-8 p-4 bg-[#E5A712] bg-opacity-10 rounded-lg border border-[#E5A712] border-opacity-30">
            <div className="flex items-center justify-center gap-2 text-[#D4951A]">
              <RefreshCw className="w-5 h-5 animate-spin" />
              <span className="font-medium">
                Kontrolujem spojenie{dots}
              </span>
            </div>
          </div>
        )}

        {/* Manual Retry Button */}
        <div className="mb-8">
          <Button
            onClick={onRetry}
            disabled={isRetrying}
            className="bg-[#E5A712] hover:bg-[#D4951A] text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isRetrying ? 'animate-spin' : ''}`} />
            {isRetrying ? 'Kontrolujem...' : 'Skúsiť znova'}
          </Button>
        </div>

        {/* Troubleshooting Tips */}
        <div className="text-left bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <h3 className="font-semibold text-black mb-3 flex items-center gap-2">
            <Server className="w-5 h-5 text-[#E5A712]" />
            Možné príčiny problému:
          </h3>
          <ul className="text-sm text-gray-600 space-y-2">
            <li className="flex items-start gap-2">
              <span className="text-[#E5A712] mt-1">•</span>
              <span>Backend server je vypnutý alebo reštartuje</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#E5A712] mt-1">•</span>
              <span>Problém so sieťovým pripojením</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#E5A712] mt-1">•</span>
              <span>Server je preťažený alebo nedostupný</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-[#E5A712] mt-1">•</span>
              <span>Údržba systému alebo aktualizácia</span>
            </li>
          </ul>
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

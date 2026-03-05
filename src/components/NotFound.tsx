import React from 'react';
import { useNavigate } from 'react-router';
import { AlertCircle, Home, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full text-center">
        {/* TUKE Gold Icon */}
        <div className="flex justify-center mb-6">
          <div className="bg-[#E5A712] rounded-full p-6">
            <AlertCircle className="w-16 h-16 text-white" />
          </div>
        </div>

        {/* Error Code */}
        <h1 className="text-6xl font-bold text-black mb-4">404</h1>

        {/* Title */}
        <h2 className="text-2xl font-semibold text-black mb-3">
          Stránka nebola nájdená
        </h2>

        {/* Description */}
        <p className="text-gray-600 mb-8">
          Ľutujeme, ale stránka, ktorú hľadáte neexistuje alebo bola presunutá.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            className="border-gray-300 hover:bg-gray-100"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Späť
          </Button>
          <Button
            onClick={() => navigate('/')}
            className="bg-[#E5A712] hover:bg-[#D4951A] text-white"
          >
            <Home className="w-4 h-4 mr-2" />
            Domovská stránka
          </Button>
        </div>

        {/* Additional Info */}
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

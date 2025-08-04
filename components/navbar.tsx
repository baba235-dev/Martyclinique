"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Menu, X, Calendar, Users, FileText, Home } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  
  console.log('Navbar component rendered');

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-medical-gradient rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="text-xl font-bold text-medical-blue">MartyClinique</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-1 text-gray-700 hover:text-medical-blue transition-colors">
              <Home size={18} />
              <span>Accueil</span>
            </Link>
            <Link href="/appointments" className="flex items-center space-x-1 text-gray-700 hover:text-medical-blue transition-colors">
              <Calendar size={18} />
              <span>Rendez-vous</span>
            </Link>
            <Link href="/doctors" className="flex items-center space-x-1 text-gray-700 hover:text-medical-blue transition-colors">
              <Users size={18} />
              <span>Médecins</span>
            </Link>
            <Link href="/patient-portal" className="flex items-center space-x-1 text-gray-700 hover:text-medical-blue transition-colors">
              <FileText size={18} />
              <span>Mon Dossier</span>
            </Link>
            <Link href="/admin" className="flex items-center space-x-1 text-gray-700 hover:text-medical-blue transition-colors">
              <Users size={18} />
              <span>Admin</span>
            </Link>
          </div>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Button className="bg-medical-blue hover:bg-blue-700 text-white">
              Prendre RDV
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-700 hover:text-medical-blue"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
              <Link href="/" className="flex items-center space-x-2 px-3 py-2 text-gray-700 hover:text-medical-blue">
                <Home size={18} />
                <span>Accueil</span>
              </Link>
              <Link href="/appointments" className="flex items-center space-x-2 px-3 py-2 text-gray-700 hover:text-medical-blue">
                <Calendar size={18} />
                <span>Rendez-vous</span>
              </Link>
              <Link href="/doctors" className="flex items-center space-x-2 px-3 py-2 text-gray-700 hover:text-medical-blue">
                <Users size={18} />
                <span>Médecins</span>
              </Link>
              <Link href="/patient-portal" className="flex items-center space-x-2 px-3 py-2 text-gray-700 hover:text-medical-blue">
                <FileText size={18} />
                <span>Mon Dossier</span>
              </Link>
              <Link href="/admin" className="flex items-center space-x-2 px-3 py-2 text-gray-700 hover:text-medical-blue">
                <Users size={18} />
                <span>Admin</span>
              </Link>
              <div className="px-3 py-2">
                <Button className="w-full bg-medical-blue hover:bg-blue-700 text-white">
                  Prendre RDV
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
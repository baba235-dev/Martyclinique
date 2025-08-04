"use client";

import { Button } from '@/components/ui/button';
import { Calendar, Clock, Shield, Users } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  console.log('HeroSection component rendered');

  return (
    <section className="bg-gradient-to-br from-medical-light via-white to-blue-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Votre santé, 
                <span className="text-medical-blue"> notre priorité</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Prenez rendez-vous facilement avec nos médecins spécialisés à MartyClinique. 
                Une expérience médicale moderne et personnalisée.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/appointments">
                <Button size="lg" className="bg-medical-blue hover:bg-blue-700 text-white px-8 py-3 text-lg">
                  <Calendar className="mr-2" size={20} />
                  Prendre Rendez-vous
                </Button>
              </Link>
              <Link href="/doctors">
                <Button size="lg" variant="outline" className="border-medical-blue text-medical-blue hover:bg-medical-blue hover:text-white px-8 py-3 text-lg">
                  <Users className="mr-2" size={20} />
                  Nos Médecins
                </Button>
              </Link>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-medical-green rounded-lg flex items-center justify-center">
                  <Calendar className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Réservation 24/7</h3>
                  <p className="text-sm text-gray-600">En ligne, à tout moment</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-medical-orange rounded-lg flex items-center justify-center">
                  <Clock className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Rappels automatiques</h3>
                  <p className="text-sm text-gray-600">SMS et e-mail</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-medical-blue rounded-lg flex items-center justify-center">
                  <Shield className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">Dossier sécurisé</h3>
                  <p className="text-sm text-gray-600">Accès patient</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Medical Illustration */}
          <div className="relative">
            <div className="bg-white rounded-2xl shadow-2xl p-8 transform rotate-2 hover:rotate-0 transition-transform duration-300">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-900">Prochains Rendez-vous</h3>
                  <span className="text-medical-green text-sm font-medium">3 aujourd'hui</span>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                    <div className="w-3 h-3 bg-medical-blue rounded-full"></div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">Dr. Baba Cisse</p>
                      <p className="text-sm text-gray-600">09:30 - Consultation générale</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
                    <div className="w-3 h-3 bg-medical-green rounded-full"></div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">Dr. Mahamat Ali</p>
                      <p className="text-sm text-gray-600">14:00 - Cardiologie</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
                    <div className="w-3 h-3 bg-medical-orange rounded-full"></div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">Dr. Mathurin Denodji</p>
                      <p className="text-sm text-gray-600">16:30 - Dermatologie</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -top-4 -right-4 bg-medical-green text-white p-4 rounded-xl shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold">98%</div>
                <div className="text-xs">Satisfaction</div>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-medical-orange text-white p-4 rounded-xl shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-xs">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
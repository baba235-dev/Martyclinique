"use client";

import { useEffect, useState } from 'react';
import Navbar from '@/components/navbar';
import HeroSection from '@/components/hero-section';
import DoctorCard from '@/components/doctor-card';
import { Doctor } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Calendar, Users, Clock, Shield } from 'lucide-react';

export default function Home() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [dbInitialized, setDbInitialized] = useState(false);

  console.log('Home page component rendered');

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      console.log('🚀 Initializing application...');
      
      // Initialize database first
      const initResponse = await fetch('/api/init-db', {
        method: 'POST',
      });
      
      if (initResponse.ok) {
        console.log('✅ Database initialized');
        setDbInitialized(true);
        
        // Fetch doctors
        const doctorsResponse = await fetch('/api/doctors');
        if (doctorsResponse.ok) {
          const doctorsData = await doctorsResponse.json();
          setDoctors(doctorsData);
          console.log('✅ Doctors loaded:', doctorsData.length);
        }
      }
    } catch (error) {
      console.error('❌ App initialization error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookAppointment = (doctorId: number) => {
    console.log('Booking appointment for doctor:', doctorId);
    // Will redirect to appointment booking page
    window.location.href = `/appointments?doctor=${doctorId}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-medical-light flex items-center justify-center">
        <div className="text-center space-y-4">
          <Loader2 className="h-12 w-12 animate-spin text-medical-blue mx-auto" />
          <p className="text-lg text-gray-600">Initialisation de MartyClinique...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      
      {/* Statistics Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-medical-blue rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-white" size={32} />
              </div>
              <div className="text-3xl font-bold text-gray-900">{doctors.length}</div>
              <div className="text-gray-600">Médecins Spécialisés</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-medical-green rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="text-white" size={32} />
              </div>
              <div className="text-3xl font-bold text-gray-900">24/7</div>
              <div className="text-gray-600">Réservation en Ligne</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-medical-orange rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-white" size={32} />
              </div>
              <div className="text-3xl font-bold text-gray-900">98%</div>
              <div className="text-gray-600">Ponctualité</div>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-medical-gray rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-white" size={32} />
              </div>
              <div className="text-3xl font-bold text-gray-900">100%</div>
              <div className="text-gray-600">Sécurisé</div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Nos Médecins Spécialisés
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une équipe de professionnels dévoués à votre santé et bien-être
            </p>
          </div>

          {doctors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {doctors.map((doctor) => (
                <DoctorCard
                  key={doctor.id}
                  doctor={doctor}
                  onBookAppointment={handleBookAppointment}
                />
              ))}
            </div>
          ) : (
            <Card className="max-w-md mx-auto">
              <CardHeader>
                <CardTitle className="text-center">État de l'Application</CardTitle>
              </CardHeader>
              <CardContent className="text-center space-y-4">
                <p className="text-gray-600">
                  {dbInitialized 
                    ? "Base de données initialisée, mais aucun médecin trouvé." 
                    : "Initialisation de la base de données en cours..."}
                </p>
                <Button 
                  onClick={initializeApp}
                  className="bg-medical-blue hover:bg-blue-700"
                >
                  Réessayer
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}

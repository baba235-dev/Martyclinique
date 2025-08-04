"use client";

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Doctor } from '@/lib/types';
import { Calendar, MapPin, Phone, Mail } from 'lucide-react';

interface DoctorCardProps {
  doctor: Doctor;
  onBookAppointment: (doctorId: number) => void;
}

export default function DoctorCard({ doctor, onBookAppointment }: DoctorCardProps) {
  console.log('DoctorCard rendered for:', doctor.name);

  const getSpecialtyColor = (specialty: string) => {
    switch (specialty.toLowerCase()) {
      case 'médecine générale':
        return 'bg-medical-blue text-white';
      case 'cardiologie':
        return 'bg-medical-green text-white';
      case 'dermatologie':
        return 'bg-medical-orange text-white';
      default:
        return 'bg-medical-gray text-white';
    }
  };

  const getAvailabilityText = () => {
    const days = Object.keys(doctor.available_hours);
    if (days.length === 0) return 'Horaires non disponibles';
    
    const firstDay = days[0];
    const hours = doctor.available_hours[firstDay];
    if (hours && hours.length >= 2) {
      return `${hours[0]} - ${hours[1]}`;
    }
    return 'Voir horaires';
  };

  return (
    <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          {/* Avatar */}
          <div className="w-16 h-16 bg-medical-gradient rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-xl">
              {doctor.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          
          {/* Doctor Info */}
          <div className="flex-1 space-y-3">
            <div>
              <h3 className="text-xl font-bold text-gray-900 group-hover:text-medical-blue transition-colors">
                {doctor.name}
              </h3>
              <Badge className={`mt-1 ${getSpecialtyColor(doctor.specialty)}`}>
                {doctor.specialty}
              </Badge>
            </div>
            
            <div className="space-y-2 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Calendar size={16} className="text-medical-blue" />
                <span>{getAvailabilityText()}</span>
              </div>
              
              <div className="flex items-center space-x-2">
                <MapPin size={16} className="text-medical-green" />
                <span>MartyClinique - Cabinet {doctor.id}</span>
              </div>
              
              {doctor.phone && (
                <div className="flex items-center space-x-2">
                  <Phone size={16} className="text-medical-orange" />
                  <span>{doctor.phone}</span>
                </div>
              )}
              
              <div className="flex items-center space-x-2">
                <Mail size={16} className="text-medical-gray" />
                <span className="truncate">{doctor.email}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="px-6 pb-6 pt-0">
        <Button 
          onClick={() => onBookAppointment(doctor.id)}
          className="w-full bg-medical-blue hover:bg-blue-700 text-white group-hover:scale-105 transition-transform"
        >
          <Calendar className="mr-2" size={18} />
          Prendre Rendez-vous
        </Button>
      </CardFooter>
    </Card>
  );
}
"use client";

import { useEffect, useState } from 'react';
import Navbar from '@/components/navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Doctor, Appointment } from '@/lib/types';
import { Stethoscope, Calendar, Users, Database, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';

export default function AdminPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [dbStatus, setDbStatus] = useState<'connected' | 'error' | 'unknown'>('unknown');

  console.log('AdminPage rendered');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      console.log('Loading admin data...');

      // Test database connection and initialize
      const initResponse = await fetch('/api/init-db');
      if (initResponse.ok) {
        setDbStatus('connected');
        console.log('Database connected successfully');

        // Load doctors
        const doctorsResponse = await fetch('/api/doctors');
        if (doctorsResponse.ok) {
          const doctorsData = await doctorsResponse.json();
          setDoctors(doctorsData);
          console.log('Doctors loaded:', doctorsData.length);
        }

        // Load appointments
        const appointmentsResponse = await fetch('/api/appointments');
        if (appointmentsResponse.ok) {
          const appointmentsData = await appointmentsResponse.json();
          setAppointments(appointmentsData);
          console.log('Appointments loaded:', appointmentsData.length);
        }
      } else {
        setDbStatus('error');
        console.error('Database connection failed');
      }
    } catch (error) {
      console.error('Error loading admin data:', error);
      setDbStatus('error');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-100 text-blue-800';
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'scheduled': return 'Programmé';
      case 'confirmed': return 'Confirmé';
      case 'completed': return 'Terminé';
      case 'cancelled': return 'Annulé';
      default: return status;
    }
  };

  const getAppointmentsByStatus = () => {
    const statusCounts = {
      scheduled: 0,
      confirmed: 0,
      completed: 0,
      cancelled: 0
    };

    appointments.forEach(appointment => {
      if (appointment.status in statusCounts) {
        statusCounts[appointment.status as keyof typeof statusCounts]++;
      }
    });

    return statusCounts;
  };

  const statusCounts = getAppointmentsByStatus();

  return (
    <div className="min-h-screen bg-medical-light">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Administration MartyClinique</h1>
            <p className="text-gray-600">Tableau de bord et gestion du système</p>
          </div>
          
          <Button 
            onClick={loadData}
            disabled={loading}
            className="bg-medical-blue hover:bg-blue-700"
          >
            <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
            Actualiser
          </Button>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* Database Status */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                  dbStatus === 'connected' ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  {dbStatus === 'connected' ? (
                    <CheckCircle className="text-green-600" size={24} />
                  ) : (
                    <AlertCircle className="text-red-600" size={24} />
                  )}
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">
                    {dbStatus === 'connected' ? 'Connecté' : 'Déconnecté'}
                  </div>
                  <div className="text-sm text-gray-600">Base de données</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Doctors Count */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-medical-blue rounded-full flex items-center justify-center">
                  <Stethoscope className="text-white" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{doctors.length}</div>
                  <div className="text-sm text-gray-600">Médecins</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Total Appointments */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-medical-green rounded-full flex items-center justify-center">
                  <Calendar className="text-white" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{appointments.length}</div>
                  <div className="text-sm text-gray-600">Rendez-vous total</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Active Appointments */}
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-medical-orange rounded-full flex items-center justify-center">
                  <Users className="text-white" size={24} />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{statusCounts.scheduled + statusCounts.confirmed}</div>
                  <div className="text-sm text-gray-600">RDV actifs</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Appointments by Status */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Calendar className="text-medical-blue" size={24} />
                <span>Statut des Rendez-vous</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Programmés</span>
                  <Badge className="bg-blue-100 text-blue-800">{statusCounts.scheduled}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Confirmés</span>
                  <Badge className="bg-green-100 text-green-800">{statusCounts.confirmed}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Terminés</span>
                  <Badge className="bg-gray-100 text-gray-800">{statusCounts.completed}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Annulés</span>
                  <Badge className="bg-red-100 text-red-800">{statusCounts.cancelled}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Stethoscope className="text-medical-green" size={24} />
                <span>Médecins Actifs</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {doctors.map((doctor) => (
                  <div key={doctor.id} className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">{doctor.name}</div>
                      <div className="text-sm text-gray-600">{doctor.specialty}</div>
                    </div>
                    <Badge variant="outline">
                      {appointments.filter(apt => apt.doctor_id === doctor.id).length} RDV
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Appointments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="text-medical-orange" size={24} />
              <span>Rendez-vous Récents</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {appointments.length > 0 ? (
              <div className="space-y-4">
                {appointments.slice(0, 10).map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <div className="font-medium">
                        {appointment.first_name} {appointment.last_name}
                      </div>
                      <div className="text-sm text-gray-600">
                        {appointment.doctor_name} • {appointment.doctor_specialty}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(appointment.appointment_date).toLocaleDateString('fr-FR', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </div>
                    </div>
                    <Badge className={getStatusColor(appointment.status)}>
                      {getStatusText(appointment.status)}
                    </Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <p className="text-gray-600">Aucun rendez-vous trouvé</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
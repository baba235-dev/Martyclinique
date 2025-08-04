"use client";

import { useEffect, useState } from 'react';
import Navbar from '@/components/navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Appointment } from '@/lib/types';
import { Calendar, Clock, User, FileText, Search, Filter } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function PatientPortalPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filteredAppointments, setFilteredAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchEmail, setSearchEmail] = useState('');
  const [searchPhone, setSearchPhone] = useState('');

  console.log('PatientPortalPage rendered');

  useEffect(() => {
    loadAppointments();
  }, []);

  useEffect(() => {
    filterAppointments();
  }, [appointments, searchEmail, searchPhone]);

  const loadAppointments = async () => {
    try {
      const response = await fetch('/api/appointments');
      if (response.ok) {
        const data = await response.json();
        setAppointments(data);
        console.log('Appointments loaded:', data.length);
      }
    } catch (error) {
      console.error('Error loading appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterAppointments = () => {
    let filtered = appointments;

    if (searchEmail) {
      filtered = filtered.filter(appointment =>
        appointment.patient_email?.toLowerCase().includes(searchEmail.toLowerCase())
      );
    }

    if (searchPhone) {
      filtered = filtered.filter(appointment =>
        appointment.patient_phone?.includes(searchPhone)
      );
    }

    setFilteredAppointments(filtered);
    console.log('Filtered appointments:', filtered.length);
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
      case 'scheduled':
        return 'Programmé';
      case 'confirmed':
        return 'Confirmé';
      case 'completed':
        return 'Terminé';
      case 'cancelled':
        return 'Annulé';
      default:
        return status;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-medical-light">
        <Navbar />
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-medical-blue mx-auto mb-4"></div>
            <p>Chargement du portail patient...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-medical-light">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Portail Patient</h1>
          <p className="text-gray-600">Consultez vos rendez-vous et votre dossier médical</p>
        </div>

        {/* Search Section */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Search className="text-medical-blue" size={24} />
              <span>Rechercher vos Rendez-vous</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="searchEmail">Rechercher par Email</Label>
                <Input
                  id="searchEmail"
                  type="email"
                  placeholder="votre@email.com"
                  value={searchEmail}
                  onChange={(e) => setSearchEmail(e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="searchPhone">Rechercher par Téléphone</Label>
                <Input
                  id="searchPhone"
                  type="tel"
                  placeholder="+33123456789"
                  value={searchPhone}
                  onChange={(e) => setSearchPhone(e.target.value)}
                />
              </div>
            </div>
            
            {(searchEmail || searchPhone) && (
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm text-gray-600">
                  {filteredAppointments.length} rendez-vous trouvé{filteredAppointments.length > 1 ? 's' : ''}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearchEmail('');
                    setSearchPhone('');
                  }}
                >
                  Effacer
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Appointments List */}
        <div className="space-y-6">
          <div className="flex items-center space-x-2">
            <Calendar className="text-medical-green" size={24} />
            <h2 className="text-2xl font-bold text-gray-900">Vos Rendez-vous</h2>
          </div>

          {filteredAppointments.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredAppointments.map((appointment) => (
                <Card key={appointment.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">
                          {appointment.first_name} {appointment.last_name}
                        </CardTitle>
                        <p className="text-sm text-gray-600">{appointment.patient_email}</p>
                      </div>
                      <Badge className={getStatusColor(appointment.status)}>
                        {getStatusText(appointment.status)}
                      </Badge>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <User className="text-medical-blue" size={18} />
                        <span className="font-medium">{appointment.doctor_name}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <FileText className="text-medical-green" size={18} />
                        <span className="text-sm">{appointment.doctor_specialty}</span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Calendar className="text-medical-orange" size={18} />
                        <span>
                          {format(new Date(appointment.appointment_date), 'dd MMMM yyyy', { locale: fr })}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Clock className="text-medical-gray" size={18} />
                        <span>
                          {format(new Date(appointment.appointment_date), 'HH:mm')}
                        </span>
                      </div>
                    </div>

                    {appointment.reason && (
                      <div className="p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm font-medium text-gray-700 mb-1">Motif :</p>
                        <p className="text-sm text-gray-600">{appointment.reason}</p>
                      </div>
                    )}

                    {appointment.notes && (
                      <div className="p-3 bg-blue-50 rounded-lg">
                        <p className="text-sm font-medium text-blue-700 mb-1">Notes médicales :</p>
                        <p className="text-sm text-blue-600">{appointment.notes}</p>
                      </div>
                    )}

                    <div className="pt-2 text-xs text-gray-500">
                      Créé le {format(new Date(appointment.created_at), 'dd/MM/yyyy à HH:mm')}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="text-center py-12">
                <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {searchEmail || searchPhone ? 'Aucun rendez-vous trouvé' : 'Aucun rendez-vous'}
                </h3>
                <p className="text-gray-600 mb-4">
                  {searchEmail || searchPhone 
                    ? 'Vérifiez vos informations de recherche' 
                    : 'Aucun rendez-vous n\'a été trouvé dans le système'}
                </p>
                <Button
                  className="bg-medical-blue hover:bg-blue-700"
                  onClick={() => window.location.href = '/appointments'}
                >
                  Prendre un Rendez-vous
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
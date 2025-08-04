"use client";

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '@/components/navbar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useToast } from '@/hooks/use-toast';
import { Doctor, AppointmentRequest } from '@/lib/types';
import { CalendarIcon, Clock, User, Mail, Phone, MapPin } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function AppointmentsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const searchParams = useSearchParams();
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    address: '',
    reason: ''
  });

  console.log('AppointmentsPage rendered');

  useEffect(() => {
    loadDoctors();
  }, []);

  useEffect(() => {
    const doctorId = searchParams.get('doctor');
    if (doctorId && doctors.length > 0) {
      const doctor = doctors.find(d => d.id === parseInt(doctorId));
      if (doctor) {
        setSelectedDoctor(doctor);
        console.log('Pre-selected doctor:', doctor.name);
      }
    }
  }, [searchParams, doctors]);

  const loadDoctors = async () => {
    try {
      const response = await fetch('/api/doctors');
      if (response.ok) {
        const data = await response.json();
        setDoctors(data);
        console.log('Doctors loaded for appointments:', data.length);
      }
    } catch (error) {
      console.error('Error loading doctors:', error);
    } finally {
      setLoading(false);
    }
  };

  const getAvailableTimeSlots = () => {
    if (!selectedDoctor || !selectedDate) return [];
    
    const dayNames = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    const dayName = dayNames[selectedDate.getDay()];
    const availableHours = selectedDoctor.available_hours[dayName];
    
    if (!availableHours || availableHours.length < 2) return [];
    
    const startTime = availableHours[0];
    const endTime = availableHours[1];
    
    const timeSlots: string[] = [];
    const start = parseInt(startTime.split(':')[0]);
    const end = parseInt(endTime.split(':')[0]);
    
    for (let hour = start; hour < end; hour++) {
      timeSlots.push(`${hour.toString().padStart(2, '0')}:00`);
      timeSlots.push(`${hour.toString().padStart(2, '0')}:30`);
    }
    
    return timeSlots;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDoctor || !selectedDate || !selectedTime) {
      toast({
        title: "Information manquante",
        description: "Veuillez sélectionner un médecin, une date et une heure.",
        variant: "destructive",
      });
      return;
    }

    setSubmitting(true);
    console.log('Submitting appointment...');

    try {
      // Validation supplémentaire
      if (!selectedDoctor) {
        throw new Error('Doctor is required');
      }
      if (!selectedDate) {
        throw new Error('Date is required');
      }
      if (!selectedTime) {
        throw new Error('Time is required');
      }
      if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
        throw new Error('Patient information is incomplete');
      }

      const appointmentDateTime = new Date(selectedDate);
      const [hours, minutes] = selectedTime.split(':');
      appointmentDateTime.setHours(parseInt(hours), parseInt(minutes));

      const formattedDate = appointmentDateTime.toISOString().split('T')[0] + ' ' + 
        appointmentDateTime.toTimeString().split(' ')[0];
      console.log('Formatted date:', formattedDate);

      console.log('Selected date:', appointmentDateTime);
      console.log('Selected time:', selectedTime);
      console.log('Selected doctor:', selectedDoctor);
      console.log('Form data:', formData);

      // Vérification du format de l'email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        throw new Error('Invalid email format');
      }

      // Vérification du format du téléphone
      const phoneRegex = /^\+?\d{1,3} ?\d{1,3} ?\d{1,4} ?\d{1,4}$/;
      if (!phoneRegex.test(formData.phone)) {
        throw new Error('Invalid phone number format. Please use format like: +235 65850227 or 65850227');
      }

      // Nettoyage du numéro de téléphone
      const cleanedPhone = formData.phone.replace(/\s+/g, '');
      console.log('Cleaned phone:', cleanedPhone);
      formData.phone = cleanedPhone;

      // Préparation des données
      // Préparation des données avec types corrects
      const appointmentData: AppointmentRequest = {
        doctor_id: selectedDoctor.id,
        appointment_date: formattedDate,
        reason: formData.reason || '',
        patient_info: {
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          phone: formData.phone,
          date_of_birth: formData.dateOfBirth || undefined,
          address: formData.address || undefined
        }
      };

      console.log('Appointment data being sent:', JSON.stringify(appointmentData, null, 2));

      // Validation finale
      if (!appointmentData.doctor_id || !appointmentData.appointment_date || !appointmentData.patient_info) {
        throw new Error('Invalid appointment data');
      }

      // Envoi de la requête
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointmentData),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create appointment');
      }

      const appointment = await response.json();
      console.log('Appointment created:', appointment);
      
      toast({
        title: "Rendez-vous confirmé !",
        description: `Votre rendez-vous avec ${selectedDoctor.name} est programmé le ${format(appointmentDateTime, 'dd MMMM yyyy à HH:mm', { locale: fr })}.`,
      });

      // Reset form
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        address: '',
        reason: ''
      });
      setSelectedDate(undefined);
      setSelectedTime('');
    } catch (error) {
      console.error('Error creating appointment:', error);
      toast({
        title: "Erreur",
        description: "Impossible de créer le rendez-vous. Veuillez réessayer.",
        variant: "destructive",
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-medical-light">
        <Navbar />
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-medical-blue mx-auto mb-4"></div>
            <p>Chargement...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-medical-light">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Prendre Rendez-vous</h1>
          <p className="text-gray-600">Réservez facilement votre consultation à MartyClinique</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="text-medical-blue" size={24} />
                <span>Informations Patient</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">Prénom *</Label>
                    <Input
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Nom *</Label>
                    <Input
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="phone">Téléphone *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="dateOfBirth">Date de naissance</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({...formData, dateOfBirth: e.target.value})}
                  />
                </div>

                <div>
                  <Label htmlFor="address">Adresse</Label>
                  <Input
                    id="address"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                  />
                </div>

                <div>
                  <Label htmlFor="reason">Motif de consultation</Label>
                  <Textarea
                    id="reason"
                    value={formData.reason}
                    onChange={(e) => setFormData({...formData, reason: e.target.value})}
                    rows={3}
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-medical-blue hover:bg-blue-700"
                  disabled={submitting}
                >
                  {submitting ? 'Création...' : 'Confirmer le Rendez-vous'}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Right Column - Appointment Details */}
          <div className="space-y-6">
            {/* Doctor Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <User className="text-medical-green" size={24} />
                  <span>Choisir un Médecin</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Select
                  value={selectedDoctor?.id.toString()}
                  onValueChange={(value) => {
                    const doctor = doctors.find(d => d.id === parseInt(value));
                    setSelectedDoctor(doctor || null);
                    setSelectedDate(undefined);
                    setSelectedTime('');
                    console.log('Doctor selected:', doctor?.name);
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un médecin" />
                  </SelectTrigger>
                  <SelectContent>
                    {doctors.map((doctor) => (
                      <SelectItem key={doctor.id} value={doctor.id.toString()}>
                        <div>
                          <div className="font-medium">{doctor.name}</div>
                          <div className="text-sm text-gray-500">{doctor.specialty}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {selectedDoctor && (
                  <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <div className="w-12 h-12 bg-medical-gradient rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">
                          {selectedDoctor.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{selectedDoctor.name}</h3>
                        <p className="text-sm text-gray-600">{selectedDoctor.specialty}</p>
                        <div className="flex items-center space-x-1 text-sm text-gray-500 mt-1">
                          <MapPin size={14} />
                          <span>MartyClinique - Cabinet {selectedDoctor.id}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Date Selection */}
            {selectedDoctor && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <CalendarIcon className="text-medical-orange" size={24} />
                    <span>Choisir une Date</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
                    className="rounded-md border"
                  />
                </CardContent>
              </Card>
            )}

            {/* Time Selection */}
            {selectedDoctor && selectedDate && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Clock className="text-medical-blue" size={24} />
                    <span>Choisir une Heure</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-2">
                    {getAvailableTimeSlots().map((time) => (
                      <Button
                        key={time}
                        variant={selectedTime === time ? "default" : "outline"}
                        className={`text-sm ${selectedTime === time ? 'bg-medical-blue hover:bg-blue-700' : ''}`}
                        onClick={() => setSelectedTime(time)}
                      >
                        {time}
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
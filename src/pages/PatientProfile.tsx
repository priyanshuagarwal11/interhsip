import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, User, Phone, Calendar, Heart, Thermometer, Activity, Save, Clock } from 'lucide-react';
import MedisetuLogo from '@/components/MedisetuLogo';
import StatusBadge from '@/components/StatusBadge';
import LoadingState from '@/components/LoadingState';
import { mockAppointments, mockPatientHistory } from '@/data/mockData';
import { Patient, PatientHistoryEntry, Appointment } from '@/types';
import { toast } from 'sonner';

const PatientProfile = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [patient, setPatient] = useState<Patient | null>(null);
  const [appointment, setAppointment] = useState<Appointment | null>(null);
  const [history, setHistory] = useState<PatientHistoryEntry[]>([]);
  const [loading, setLoading] = useState(true);

  // Form state
  const [formData, setFormData] = useState({
    complaint: '',
    notes: '',
    bp: '',
    pulse: '',
    temp: '',
  });
  const [saving, setSaving] = useState(false);

  // Check authentication and load data
  useEffect(() => {
    const storedDoctorId = localStorage.getItem('doctorId');
    if (!storedDoctorId) {
      navigate('/doctor/login');
      return;
    }

    // Simulate loading
    const timer = setTimeout(() => {
      // Find patient from appointments
      const foundAppointment = mockAppointments.find((apt) => apt.patient.id === id);
      if (foundAppointment) {
        setPatient(foundAppointment.patient);
        setAppointment(foundAppointment);
      }

      // Load patient history
      const patientHistory = mockPatientHistory.filter((h) => h.patientId === id);
      
      // Load saved history from localStorage
      const savedHistory = JSON.parse(localStorage.getItem(`patientHistory_${id}`) || '[]');
      setHistory([...savedHistory, ...patientHistory]);
      
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [id, navigate]);

  const handleSaveInfo = async () => {
    if (!formData.complaint.trim()) {
      toast.error('Please enter current complaint');
      return;
    }

    setSaving(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 600));

    const newEntry: PatientHistoryEntry = {
      id: `H${Date.now()}`,
      patientId: id!,
      date: new Date().toISOString().split('T')[0],
      complaint: formData.complaint,
      notes: formData.notes,
      vitals: {
        bp: formData.bp || 'N/A',
        pulse: formData.pulse || 'N/A',
        temp: formData.temp || 'N/A',
      },
    };

    // Save to localStorage
    const existingHistory = JSON.parse(localStorage.getItem(`patientHistory_${id}`) || '[]');
    const updatedHistory = [newEntry, ...existingHistory];
    localStorage.setItem(`patientHistory_${id}`, JSON.stringify(updatedHistory));

    // Update state
    setHistory((prev) => [newEntry, ...prev]);

    // Reset form
    setFormData({
      complaint: '',
      notes: '',
      bp: '',
      pulse: '',
      temp: '',
    });

    setSaving(false);
    toast.success('Patient info saved successfully!');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  if (loading) {
    return (
      <div className="page-container">
        <header className="page-header">
          <div className="max-w-4xl mx-auto">
            <MedisetuLogo size="sm" />
          </div>
        </header>
        <main className="content-container">
          <LoadingState message="Loading patient profile..." />
        </main>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="page-container">
        <header className="page-header">
          <div className="max-w-4xl mx-auto">
            <MedisetuLogo size="sm" />
          </div>
        </header>
        <main className="content-container">
          <div className="text-center py-16">
            <p className="text-muted-foreground">Patient not found</p>
            <button
              onClick={() => navigate('/doctor/appointments')}
              className="btn-primary-medical mt-4"
            >
              Back to Appointments
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="page-container">
      {/* Header */}
      <header className="page-header">
        <div className="max-w-4xl mx-auto flex items-center gap-4">
          <button
            onClick={() => navigate('/doctor/appointments')}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="hidden sm:inline">Back</span>
          </button>
          <div className="h-6 w-px bg-border" />
          <MedisetuLogo size="sm" />
        </div>
      </header>

      {/* Content */}
      <main className="content-container animate-fade-in space-y-6">
        {/* Patient Summary Card */}
        <div className="card-medical p-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
              <User className="h-7 w-7 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h1 className="text-xl font-bold text-foreground">
                    {patient.name}
                  </h1>
                  <p className="text-muted-foreground">
                    {patient.age} years / {patient.gender}
                  </p>
                </div>
                {appointment && <StatusBadge status={appointment.status} />}
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  <span>{patient.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <User className="h-4 w-4" />
                  <span>Patient ID: {patient.id}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Save Patient Info Form */}
        <div className="card-medical p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Save Patient Info
          </h2>

          <div className="space-y-4">
            {/* Complaint */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Current Complaint <span className="text-destructive">*</span>
              </label>
              <input
                type="text"
                value={formData.complaint}
                onChange={(e) => setFormData((prev) => ({ ...prev, complaint: e.target.value }))}
                placeholder="e.g., Fever and cold symptoms"
                className="input-medical"
              />
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Notes
              </label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData((prev) => ({ ...prev, notes: e.target.value }))}
                placeholder="Doctor's notes and observations..."
                rows={3}
                className="input-medical resize-none"
              />
            </div>

            {/* Vitals */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Vitals
              </label>
              <div className="grid grid-cols-3 gap-3">
                <div className="relative">
                  <Heart className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={formData.bp}
                    onChange={(e) => setFormData((prev) => ({ ...prev, bp: e.target.value }))}
                    placeholder="BP (120/80)"
                    className="input-medical pl-10 text-sm"
                  />
                </div>
                <div className="relative">
                  <Activity className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={formData.pulse}
                    onChange={(e) => setFormData((prev) => ({ ...prev, pulse: e.target.value }))}
                    placeholder="Pulse (72)"
                    className="input-medical pl-10 text-sm"
                  />
                </div>
                <div className="relative">
                  <Thermometer className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="text"
                    value={formData.temp}
                    onChange={(e) => setFormData((prev) => ({ ...prev, temp: e.target.value }))}
                    placeholder="Temp (98.6°F)"
                    className="input-medical pl-10 text-sm"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleSaveInfo}
              disabled={saving}
              className="btn-primary-medical"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Saving...' : 'Save Info'}
            </button>
          </div>
        </div>

        {/* Patient History */}
        <div className="card-medical p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">
            Patient History
          </h2>

          {history.length === 0 ? (
            <p className="text-muted-foreground text-center py-8">
              No history records found
            </p>
          ) : (
            <div className="space-y-4">
              {history.map((entry, index) => (
                <div
                  key={entry.id}
                  className="p-4 bg-muted/50 rounded-lg border border-border/50 animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                    <Calendar className="h-4 w-4" />
                    <span>{formatDate(entry.date)}</span>
                  </div>
                  <h4 className="font-medium text-foreground mb-1">
                    {entry.complaint}
                  </h4>
                  {entry.notes && (
                    <p className="text-sm text-muted-foreground mb-2">
                      {entry.notes}
                    </p>
                  )}
                  <div className="flex gap-4 text-xs text-muted-foreground">
                    <span>BP: {entry.vitals.bp}</span>
                    <span>Pulse: {entry.vitals.pulse}</span>
                    <span>Temp: {entry.vitals.temp}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default PatientProfile;

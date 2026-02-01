import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Phone, Calendar, Clock, FileText } from 'lucide-react';
import MedisetuLogo from '@/components/MedisetuLogo';
import { timeSlots, mockAppointments } from '@/data/mockData';
import { Gender, BookAppointmentForm } from '@/types';
import { toast } from 'sonner';

const BookAppointment = () => {
  const navigate = useNavigate();
  const [bookedSlots, setBookedSlots] = useState<{ date: string; timeSlot: string }[]>([]);
  const [form, setForm] = useState<BookAppointmentForm>({
    patientName: '',
    phone: '',
    age: '',
    gender: 'Male',
    date: '',
    timeSlot: '',
    reason: '',
  });
  const [errors, setErrors] = useState<Partial<BookAppointmentForm>>({});
  const [submitting, setSubmitting] = useState(false);

  // Check authentication and load booked slots
  useEffect(() => {
    const storedDoctorId = localStorage.getItem('doctorId');
    if (!storedDoctorId) {
      navigate('/doctor/login');
      return;
    }

    // Load existing booked slots (from mock data + localStorage)
    const existingSlots = mockAppointments.map((apt) => ({
      date: apt.date,
      timeSlot: apt.timeSlot,
    }));
    
    const storedSlots = JSON.parse(localStorage.getItem('bookedSlots') || '[]');
    setBookedSlots([...existingSlots, ...storedSlots]);
  }, [navigate]);

  const handleChange = (field: keyof BookAppointmentForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<BookAppointmentForm> = {};

    if (!form.patientName.trim()) {
      newErrors.patientName = 'Patient name is required';
    }
    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    }
    if (!form.age.trim() || isNaN(Number(form.age)) || Number(form.age) <= 0) {
      newErrors.age = 'Valid age is required';
    }
    if (!form.date) {
      newErrors.date = 'Date is required';
    }
    if (!form.timeSlot) {
      newErrors.timeSlot = 'Time slot is required';
    }

    // Check for slot conflict
    if (form.date && form.timeSlot) {
      const isSlotTaken = bookedSlots.some(
        (slot) => slot.date === form.date && slot.timeSlot === form.timeSlot
      );
      if (isSlotTaken) {
        newErrors.timeSlot = 'This slot is already booked. Please select a different time.';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Save new booked slot
    const newSlot = { date: form.date, timeSlot: form.timeSlot };
    const updatedSlots = [...bookedSlots, newSlot];
    localStorage.setItem('bookedSlots', JSON.stringify(updatedSlots));

    toast.success('Appointment booked successfully!');
    navigate('/doctor/appointments');
  };

  // Get today's date in YYYY-MM-DD format for min date
  const today = new Date().toISOString().split('T')[0];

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
      <main className="content-container animate-fade-in">
        <h1 className="text-2xl font-bold text-foreground mb-6">Book Appointment</h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Patient Details Section */}
          <div className="card-medical p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <User className="h-5 w-5 text-primary" />
              Patient Details
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Patient Name */}
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-foreground mb-2">
                  Patient Name <span className="text-destructive">*</span>
                </label>
                <input
                  type="text"
                  value={form.patientName}
                  onChange={(e) => handleChange('patientName', e.target.value)}
                  placeholder="Enter patient name"
                  className="input-medical"
                />
                {errors.patientName && (
                  <p className="text-destructive text-sm mt-1">{errors.patientName}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Phone Number <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="input-medical pl-10"
                  />
                </div>
                {errors.phone && (
                  <p className="text-destructive text-sm mt-1">{errors.phone}</p>
                )}
              </div>

              {/* Age */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Age <span className="text-destructive">*</span>
                </label>
                <input
                  type="number"
                  value={form.age}
                  onChange={(e) => handleChange('age', e.target.value)}
                  placeholder="25"
                  min="0"
                  max="150"
                  className="input-medical"
                />
                {errors.age && (
                  <p className="text-destructive text-sm mt-1">{errors.age}</p>
                )}
              </div>

              {/* Gender */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Gender
                </label>
                <select
                  value={form.gender}
                  onChange={(e) => handleChange('gender', e.target.value as Gender)}
                  className="input-medical"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>

          {/* Appointment Details Section */}
          <div className="card-medical p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              Appointment Details
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Date <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                  <input
                    type="date"
                    value={form.date}
                    onChange={(e) => handleChange('date', e.target.value)}
                    min={today}
                    className="input-medical pl-10"
                  />
                </div>
                {errors.date && (
                  <p className="text-destructive text-sm mt-1">{errors.date}</p>
                )}
              </div>

              {/* Time Slot */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Time Slot <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
                  <select
                    value={form.timeSlot}
                    onChange={(e) => handleChange('timeSlot', e.target.value)}
                    className="input-medical pl-10"
                  >
                    <option value="">Select time slot</option>
                    {timeSlots.map((slot) => {
                      const isBooked = form.date && bookedSlots.some(
                        (s) => s.date === form.date && s.timeSlot === slot
                      );
                      return (
                        <option key={slot} value={slot} disabled={isBooked}>
                          {slot} {isBooked ? '(Booked)' : ''}
                        </option>
                      );
                    })}
                  </select>
                </div>
                {errors.timeSlot && (
                  <p className="text-destructive text-sm mt-1">{errors.timeSlot}</p>
                )}
              </div>
            </div>
          </div>

          {/* Reason Section */}
          <div className="card-medical p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              Reason for Visit
            </h2>
            
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Complaint / Reason
              </label>
              <textarea
                value={form.reason}
                onChange={(e) => handleChange('reason', e.target.value)}
                placeholder="Describe the reason for visit..."
                rows={3}
                className="input-medical resize-none"
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={() => navigate('/doctor/appointments')}
              className="btn-outline-medical"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary-medical"
            >
              {submitting ? 'Booking...' : 'Book Appointment'}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default BookAppointment;

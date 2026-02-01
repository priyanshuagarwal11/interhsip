import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, LogOut, Plus, Phone, Clock, User, RefreshCw } from 'lucide-react';
import MedisetuLogo from '@/components/MedisetuLogo';
import StatusBadge from '@/components/StatusBadge';
import LoadingState from '@/components/LoadingState';
import EmptyState from '@/components/EmptyState';
import { mockAppointments } from '@/data/mockData';
import { Appointment, AppointmentStatus } from '@/types';

type FilterType = 'All' | 'Scheduled' | 'Completed';

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const [doctorId, setDoctorId] = useState('');
  const navigate = useNavigate();

  const loadAppointments = () => {
    setLoading(true);
    setError(false);
    
    // Simulate loading with occasional error for demo
    const timer = setTimeout(() => {
      // Uncomment below to simulate error
      // if (Math.random() > 0.8) {
      //   setError(true);
      //   setLoading(false);
      //   return;
      // }
      setAppointments(mockAppointments);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  };

  // Check authentication
  useEffect(() => {
    const storedDoctorId = localStorage.getItem('doctorId');
    if (!storedDoctorId) {
      navigate('/doctor/login');
      return;
    }
    setDoctorId(storedDoctorId);
    loadAppointments();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('doctorId');
    navigate('/doctor/login');
  };

  const handleMarkCompleted = (appointmentId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setAppointments((prev) =>
      prev.map((apt) =>
        apt.id === appointmentId ? { ...apt, status: 'Completed' as AppointmentStatus } : apt
      )
    );
  };

  const filters: FilterType[] = ['All', 'Scheduled', 'Completed'];

  // Filter and search logic
  const filteredAppointments = appointments.filter((apt) => {
    const matchesSearch =
      apt.patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      apt.patient.phone.includes(searchQuery);

    const matchesFilter =
      activeFilter === 'All' || apt.status === activeFilter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="page-container">
      {/* Header */}
      <header className="page-header">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <MedisetuLogo size="sm" />
              <div className="hidden sm:block h-6 w-px bg-border" />
              <span className="hidden sm:block text-sm text-muted-foreground">
                Dr. {doctorId}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate('/doctor/book')}
                className="btn-primary-medical h-9 px-3 text-sm"
              >
                <Plus className="h-4 w-4" />
                <span className="hidden sm:inline">Book Appointment</span>
              </button>
              <button
                onClick={handleLogout}
                className="btn-outline-medical h-9 px-3 text-sm"
              >
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
          <h1 className="text-xl font-bold text-foreground">Today's Appointments</h1>
        </div>
      </header>

      {/* Content */}
      <main className="content-container">
        {/* Search and Filter */}
        <div className="space-y-4 mb-6">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by patient name or phone..."
              className="input-medical pl-11"
            />
          </div>

          {/* Filter Chips */}
          <div className="flex gap-2 flex-wrap">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`filter-chip ${
                  activeFilter === filter ? 'filter-chip-active' : ''
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Appointments List */}
        {loading ? (
          <LoadingState message="Loading appointments..." />
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-16 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
              <RefreshCw className="h-8 w-8 text-destructive" />
            </div>
            <p className="text-foreground font-medium mb-2">Failed to load appointments</p>
            <p className="text-muted-foreground text-sm mb-4">Please try again</p>
            <button onClick={loadAppointments} className="btn-primary-medical">
              <RefreshCw className="h-4 w-4" />
              Retry
            </button>
          </div>
        ) : filteredAppointments.length === 0 ? (
          <EmptyState type="appointments" />
        ) : (
          <div className="space-y-3">
            {filteredAppointments.map((apt, index) => (
              <div
                key={apt.id}
                className="card-medical p-4 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-semibold text-foreground">
                          {apt.patient.name}
                        </h3>
                        <span className="text-sm text-muted-foreground">
                          {apt.patient.age}y / {apt.patient.gender}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Phone className="h-3.5 w-3.5" />
                          {apt.patient.phone}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {apt.timeSlot}
                        </span>
                      </div>
                      {apt.reason && (
                        <p className="text-sm text-muted-foreground mt-1 truncate">
                          {apt.reason}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <StatusBadge status={apt.status} />
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate(`/doctor/patient/${apt.patient.id}`)}
                        className="text-sm font-medium text-primary hover:underline"
                      >
                        Open Profile
                      </button>
                      {apt.status !== 'Completed' && (
                        <button
                          onClick={(e) => handleMarkCompleted(apt.id, e)}
                          className="text-sm font-medium text-muted-foreground hover:text-foreground"
                        >
                          Mark Done
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default DoctorAppointments;

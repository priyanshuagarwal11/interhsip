import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, LogOut, FileText, Calendar, Building2 } from 'lucide-react';
import MedisetuLogo from '@/components/MedisetuLogo';
import StatusBadge from '@/components/StatusBadge';
import LoadingState from '@/components/LoadingState';
import EmptyState from '@/components/EmptyState';
import { mockReports } from '@/data/mockData';
import { Report, ReportStatus } from '@/types';

type FilterType = 'All' | ReportStatus;

const ReportsLocker = () => {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('All');
  const [patientId, setPatientId] = useState('');
  const navigate = useNavigate();

  // Check authentication
  useEffect(() => {
    const storedPatientId = localStorage.getItem('patientId');
    if (!storedPatientId) {
      navigate('/');
      return;
    }
    setPatientId(storedPatientId);

    // Simulate loading
    const timer = setTimeout(() => {
      setReports(mockReports);
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('patientId');
    navigate('/');
  };

  const filters: FilterType[] = ['All', 'Normal', 'Abnormal', 'Pending'];

  // Filter and search logic
  const filteredReports = reports.filter((report) => {
    const matchesSearch =
      report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      report.source.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = activeFilter === 'All' || report.status === activeFilter;

    return matchesSearch && matchesFilter;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="page-container">
      {/* Header */}
      <header className="page-header">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <MedisetuLogo size="sm" />
            <div className="hidden sm:block h-6 w-px bg-border" />
            <h1 className="hidden sm:block text-lg font-semibold text-foreground">
              Reports Locker
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">
              Patient ID: <span className="font-medium text-foreground">{patientId}</span>
            </span>
            <button
              onClick={handleLogout}
              className="btn-outline-medical h-9 px-3 text-sm"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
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
              placeholder="Search reports (CBC, X-Ray, Apollo...)"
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

        {/* Reports List */}
        {loading ? (
          <LoadingState message="Loading your reports..." />
        ) : filteredReports.length === 0 ? (
          <EmptyState type="reports" />
        ) : (
          <div className="space-y-3">
            {filteredReports.map((report, index) => (
              <div
                key={report.id}
                className="card-medical p-4 animate-fade-in cursor-pointer"
                style={{ animationDelay: `${index * 50}ms` }}
                onClick={() => navigate(`/report/${report.id}`)}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
                      <FileText className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-foreground truncate">
                        {report.title}
                      </h3>
                      <div className="flex items-center gap-3 mt-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatDate(report.date)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Building2 className="h-3.5 w-3.5" />
                          {report.source}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <StatusBadge status={report.status} />
                    <button className="text-sm font-medium text-primary hover:underline">
                      View Report
                    </button>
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

export default ReportsLocker;

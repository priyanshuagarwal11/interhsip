import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, FileText, Calendar, Building2, Download, File } from 'lucide-react';
import MedisetuLogo from '@/components/MedisetuLogo';
import StatusBadge from '@/components/StatusBadge';
import LoadingState from '@/components/LoadingState';
import { mockReports } from '@/data/mockData';
import { Report } from '@/types';

const ReportDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [report, setReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);

  // Check authentication
  useEffect(() => {
    const storedPatientId = localStorage.getItem('patientId');
    if (!storedPatientId) {
      navigate('/');
      return;
    }

    // Simulate loading
    const timer = setTimeout(() => {
      const foundReport = mockReports.find((r) => r.id === id);
      setReport(foundReport || null);
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [id, navigate]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  const handleDownload = () => {
    // Simulated download - in real app would download actual file
    alert('Download started! (This is a demo)');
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
          <LoadingState message="Loading report details..." />
        </main>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="page-container">
        <header className="page-header">
          <div className="max-w-4xl mx-auto">
            <MedisetuLogo size="sm" />
          </div>
        </header>
        <main className="content-container">
          <div className="text-center py-16">
            <p className="text-muted-foreground">Report not found</p>
            <button
              onClick={() => navigate('/reports')}
              className="btn-primary-medical mt-4"
            >
              Back to Reports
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
            onClick={() => navigate('/reports')}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="hidden sm:inline">Back to Reports</span>
          </button>
          <div className="h-6 w-px bg-border" />
          <MedisetuLogo size="sm" />
        </div>
      </header>

      {/* Content */}
      <main className="content-container animate-fade-in">
        {/* Report Summary Card */}
        <div className="card-medical p-6 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center flex-shrink-0">
              <FileText className="h-7 w-7 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h1 className="text-xl font-bold text-foreground mb-2">
                    {report.title}
                  </h1>
                  <StatusBadge status={report.status} />
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(report.date)}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Building2 className="h-4 w-4" />
                  <span>{report.source}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Report File Section (Bonus) */}
        {report.fileName && (
          <div className="card-medical p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Report File
            </h2>
            <div className="flex items-center justify-between gap-4 p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <File className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{report.fileName}</p>
                  <p className="text-sm text-muted-foreground">{report.fileSize}</p>
                </div>
              </div>
              <button
                onClick={handleDownload}
                className="btn-primary-medical h-10 px-4"
              >
                <Download className="h-4 w-4" />
                <span className="hidden sm:inline">Download</span>
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default ReportDetails;

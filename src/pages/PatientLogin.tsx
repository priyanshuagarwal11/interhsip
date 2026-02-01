import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MedisetuLogo from '@/components/MedisetuLogo';
import { User } from 'lucide-react';

const PatientLogin = () => {
  const [patientId, setPatientId] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Check if already logged in
  useEffect(() => {
    const existingPatientId = localStorage.getItem('patientId');
    if (existingPatientId) {
      navigate('/reports');
    }
  }, [navigate]);

  const handleContinue = () => {
    if (!patientId.trim()) {
      setError('Please enter Patient ID');
      return;
    }
    
    setError('');
    localStorage.setItem('patientId', patientId.trim());
    navigate('/reports');
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleContinue();
    }
  };

  return (
    <div className="page-container flex items-center justify-center p-4">
      <div className="w-full max-w-md animate-fade-in">
        <div className="card-medical p-8">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <MedisetuLogo size="lg" />
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-center text-foreground mb-2">
            Patient Login
          </h1>
          <p className="text-muted-foreground text-center mb-8">
            Access your medical reports securely
          </p>

          {/* Input */}
          <div className="space-y-4">
            <div>
              <label htmlFor="patientId" className="block text-sm font-medium text-foreground mb-2">
                Phone Number / Patient ID
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  id="patientId"
                  type="text"
                  value={patientId}
                  onChange={(e) => {
                    setPatientId(e.target.value);
                    if (error) setError('');
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Enter your Patient ID"
                  className="input-medical pl-11"
                  autoFocus
                />
              </div>
              {error && (
                <p className="text-destructive text-sm mt-2 animate-fade-in">
                  {error}
                </p>
              )}
            </div>

            <button
              onClick={handleContinue}
              className="btn-primary-medical w-full mt-6"
            >
              Continue
            </button>
          </div>

          {/* Footer */}
          <p className="text-xs text-muted-foreground text-center mt-8">
            Your health data is secured with end-to-end encryption
          </p>
        </div>
      </div>
    </div>
  );
};

export default PatientLogin;

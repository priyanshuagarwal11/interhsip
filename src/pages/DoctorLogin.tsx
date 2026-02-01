import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MedisetuLogo from '@/components/MedisetuLogo';
import { Stethoscope } from 'lucide-react';

const DoctorLogin = () => {
  const [doctorId, setDoctorId] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Check if already logged in
  useEffect(() => {
    const existingDoctorId = localStorage.getItem('doctorId');
    if (existingDoctorId) {
      navigate('/doctor/appointments');
    }
  }, [navigate]);

  const handleContinue = () => {
    if (!doctorId.trim()) {
      setError('Please enter Doctor ID');
      return;
    }
    
    setError('');
    localStorage.setItem('doctorId', doctorId.trim());
    navigate('/doctor/appointments');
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
            Medisetu Doctor
          </h1>
          <p className="text-muted-foreground text-center mb-8">
            Access your appointment dashboard
          </p>

          {/* Input */}
          <div className="space-y-4">
            <div>
              <label htmlFor="doctorId" className="block text-sm font-medium text-foreground mb-2">
                Doctor ID / Email
              </label>
              <div className="relative">
                <Stethoscope className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <input
                  id="doctorId"
                  type="text"
                  value={doctorId}
                  onChange={(e) => {
                    setDoctorId(e.target.value);
                    if (error) setError('');
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Enter your Doctor ID"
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
            Secure access to patient records and appointments
          </p>
        </div>
      </div>
    </div>
  );
};

export default DoctorLogin;

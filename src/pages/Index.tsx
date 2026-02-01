import { useNavigate } from 'react-router-dom';
import MedisetuLogo from '@/components/MedisetuLogo';
import { User, Stethoscope, Shield, Clock, FileText, Heart } from 'lucide-react';

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="page-container">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 gradient-hero opacity-5" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative max-w-4xl mx-auto px-4 py-16 sm:py-24">
          {/* Logo */}
          <div className="flex justify-center mb-8 animate-fade-in">
            <MedisetuLogo size="lg" />
          </div>

          {/* Tagline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-foreground mb-4 animate-fade-in">
            Your Health, <span className="text-primary">Simplified</span>
          </h1>
          <p className="text-lg text-muted-foreground text-center max-w-xl mx-auto mb-12 animate-fade-in">
            Secure access to your medical reports and streamlined appointment management for healthcare professionals.
          </p>

          {/* Portal Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {/* Patient Portal */}
            <div
              className="card-medical p-6 cursor-pointer group animate-fade-in"
              style={{ animationDelay: '100ms' }}
              onClick={() => navigate('/')}
            >
              <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <User className="h-7 w-7 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">
                Patient Portal
              </h2>
              <p className="text-muted-foreground text-sm mb-4">
                Access your medical reports, test results, and health records securely.
              </p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate('/');
                }}
                className="btn-primary-medical w-full"
              >
                Patient Login
              </button>
            </div>

            {/* Doctor Portal */}
            <div
              className="card-medical p-6 cursor-pointer group animate-fade-in"
              style={{ animationDelay: '200ms' }}
              onClick={() => navigate('/doctor/login')}
            >
              <div className="w-14 h-14 rounded-xl bg-accent flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Stethoscope className="h-7 w-7 text-primary" />
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2">
                Doctor Dashboard
              </h2>
              <p className="text-muted-foreground text-sm mb-4">
                Manage appointments, patient records, and clinical notes efficiently.
              </p>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate('/doctor/login');
                }}
                className="btn-outline-medical w-full"
              >
                Doctor Login
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-card border-t border-border">
        <div className="max-w-4xl mx-auto px-4 py-16">
          <h2 className="text-2xl font-bold text-center text-foreground mb-12">
            Why Choose Medisetu?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                icon: Shield,
                title: 'Secure & Private',
                description: 'End-to-end encryption protects your sensitive health data',
              },
              {
                icon: Clock,
                title: 'Quick Access',
                description: 'Get instant access to all your medical reports anytime',
              },
              {
                icon: FileText,
                title: 'Organized Records',
                description: 'All your health records in one place, easy to find and share',
              },
            ].map((feature, index) => (
              <div
                key={feature.title}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${300 + index * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 text-muted-foreground mb-2">
            <Heart className="h-4 w-4 text-primary fill-primary" />
            <span className="text-sm">Made with care for better healthcare</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © 2026 Medisetu. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;

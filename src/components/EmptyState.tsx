import { FileX, Calendar } from 'lucide-react';

interface EmptyStateProps {
  type?: 'reports' | 'appointments';
  message?: string;
}

const EmptyState = ({ type = 'reports', message }: EmptyStateProps) => {
  const Icon = type === 'reports' ? FileX : Calendar;
  const defaultMessage = type === 'reports' 
    ? 'No reports found' 
    : 'No appointments today';

  return (
    <div className="flex flex-col items-center justify-center py-16 animate-fade-in">
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
      <p className="text-muted-foreground text-base">{message || defaultMessage}</p>
    </div>
  );
};

export default EmptyState;

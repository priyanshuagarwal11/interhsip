import { ReportStatus, AppointmentStatus } from '@/types';

interface StatusBadgeProps {
  status: ReportStatus | AppointmentStatus;
}

const StatusBadge = ({ status }: StatusBadgeProps) => {
  const getStatusClass = () => {
    switch (status) {
      case 'Normal':
      case 'Completed':
        return 'status-normal';
      case 'Abnormal':
        return 'status-abnormal';
      case 'Pending':
        return 'status-pending';
      case 'Scheduled':
        return 'status-scheduled';
      case 'Checked-in':
        return 'status-checkedin';
      default:
        return 'status-pending';
    }
  };

  return (
    <span className={`status-badge ${getStatusClass()}`}>
      {status}
    </span>
  );
};

export default StatusBadge;

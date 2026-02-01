import { Heart } from 'lucide-react';

interface MedisetuLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const MedisetuLogo = ({ className = '', size = 'md' }: MedisetuLogoProps) => {
  const sizeClasses = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-4xl',
  };

  const iconSizes = {
    sm: 20,
    md: 28,
    lg: 40,
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className="relative">
        <Heart
          size={iconSizes[size]}
          className="text-primary fill-primary"
          strokeWidth={2}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-xs">+</span>
        </div>
      </div>
      <span className={`font-bold text-foreground ${sizeClasses[size]}`}>
        Medi<span className="text-primary">setu</span>
      </span>
    </div>
  );
};

export default MedisetuLogo;

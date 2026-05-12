import { View } from '@tarojs/components';
import cn from 'classnames';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  featured?: boolean;
}

export default function Card({ children, className, onClick, padding = 'md', featured = false }: CardProps) {
  const paddings: Record<string, string> = {
    none: '',
    sm: 'p-3.5',
    md: 'p-5',
    lg: 'p-6',
  };

  return (
    <View
      className={cn(
        'card-surface rounded-2xl border border-cream-200/60',
        featured ? 'shadow-card ring-1 ring-rose-200/30' : 'shadow-soft',
        paddings[padding],
        onClick && 'active:scale-[0.985] transition-transform duration-200',
        className
      )}
      onClick={onClick}
    >
      {children}
    </View>
  );
}

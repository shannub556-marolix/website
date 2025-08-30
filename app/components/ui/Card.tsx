import { CardProps } from '@/types';
import { cn } from '@/lib/utils';

export default function Card({
  children,
  className,
  hover = true,
  padding = 'md',
  ...props
}: CardProps & React.HTMLAttributes<HTMLDivElement>) {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };

  const classes = cn(
    'bg-white rounded-xl border border-gray-100',
    hover && 'hover:shadow-md transition-shadow duration-200',
    paddingClasses[padding],
    className
  );

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}

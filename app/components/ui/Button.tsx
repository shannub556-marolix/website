import Link from 'next/link';
import { ButtonProps } from '@/types';
import { cn } from '@/lib/utils';

type ButtonComponentProps = ButtonProps & 
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonProps> &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonProps>;

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  disabled = false,
  className,
  icon,
  ...props
}: ButtonComponentProps) {
  const baseClasses = "inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white focus:ring-blue-500 shadow-sm hover:shadow-md",
    secondary: "bg-gray-100 hover:bg-gray-200 text-gray-900 focus:ring-gray-500",
    outline: "border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white focus:ring-blue-500",
    ghost: "text-gray-700 hover:bg-gray-100 focus:ring-gray-500"
  };
  
  const sizes = {
    sm: "px-4 py-2 text-sm gap-2",
    md: "px-6 py-3 text-base gap-2",
    lg: "px-8 py-4 text-lg gap-3"
  };
  
  const classes = cn(
    baseClasses,
    variants[variant],
    sizes[size],
    className
  );
  
  if (href) {
    // Filter out button-specific props for Link component
    const { form: _form, formAction: _formAction, formEncType: _formEncType, formMethod: _formMethod, formNoValidate: _formNoValidate, formTarget: _formTarget, ...linkProps } = props;
    return (
      <Link href={href} className={classes} {...linkProps}>
        {icon && icon}
        {children}
      </Link>
    );
  }
  
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...props}
    >
      {icon && icon}
      {children}
    </button>
  );
}

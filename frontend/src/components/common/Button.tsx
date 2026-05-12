import { View, Text } from '@tarojs/components';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  disabled?: boolean;
  block?: boolean;
  className?: string;
  onClick?: () => void;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  block = false,
  className,
  onClick,
}: ButtonProps) {
  const isDisabled = disabled || loading;

  const variantStyles: Record<string, Record<string, string>> = {
    primary: {
      background: '#c97d60',
      color: '#fff',
      boxShadow: '0 2px 8px rgba(201,125,96,0.25)',
    },
    secondary: {
      background: '#f5f0ea',
      color: '#4a3d3a',
      border: '1px solid #efe8df',
    },
    ghost: {
      background: 'transparent',
      color: '#c97d60',
    },
    danger: {
      background: 'rgba(239,68,68,0.08)',
      color: '#dc2626',
      border: '1px solid #fecaca',
    },
  };

  const sizeStyles: Record<string, Record<string, string>> = {
    sm: { padding: '8px 16px', fontSize: '13px', borderRadius: '12px' },
    md: { padding: '12px 24px', fontSize: '15px', borderRadius: '14px' },
    lg: { padding: '14px 28px', fontSize: '17px', borderRadius: '16px' },
  };

  const vs = variantStyles[variant];
  const ss = sizeStyles[size];

  return (
    <View
      onClick={isDisabled ? undefined : onClick}
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 500,
        transition: 'all 0.2s ease',
        cursor: isDisabled ? 'default' : 'pointer',
        userSelect: 'none',
        WebkitUserSelect: 'none',
        opacity: isDisabled ? 0.5 : 1,
        width: block ? '100%' : undefined,
        ...ss,
        ...vs,
      }}
      className={className}
    >
      {loading && (
        <View
          style={{
            width: '16px',
            height: '16px',
            border: '2px solid currentColor',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            marginRight: '8px',
            flexShrink: 0,
            animation: 'spin 0.8s linear infinite',
          }}
        />
      )}
      <Text>{children}</Text>
    </View>
  );
}

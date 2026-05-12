import { View, Text, Input } from '@tarojs/components';

interface InputProps {
  label?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  type?: 'text' | 'number' | 'password';
  maxLength?: number;
  disabled?: boolean;
  className?: string;
  suffix?: React.ReactNode;
  prefix?: React.ReactNode;
}

export default function FormInput({
  label,
  value,
  onChange,
  placeholder,
  error,
  type = 'text',
  maxLength,
  disabled,
  className,
  suffix,
  prefix,
}: InputProps) {
  const inputId = label ? `input-${label}` : undefined;

  return (
    <View className={`w-full ${className || ''}`}>
      {label && (
        <Text className="block text-xs font-medium mb-1.5 ml-1" style={{ color: '#978b87' }}>
          {label}
        </Text>
      )}
      <View
        className={`flex items-center rounded-2xl px-4 border transition-colors ${
          error ? 'border-red-300 bg-red-50/30' : 'border-gray-200 bg-cream-50 focus-within:border-rose-300 focus-within:bg-white'
        }`}
        style={{
          borderColor: error ? '#fca5a5' : '#efe8df',
          backgroundColor: error ? '#fef2f2' : '#faf7f4',
        }}
      >
        {prefix && <View className="mr-2 flex-shrink-0">{prefix}</View>}
        <Input
          className="flex-1"
          style={{ minHeight: '44px' }}
          value={value}
          onInput={(e) => onChange(e.detail.value)}
          placeholder={placeholder || ''}
          type={type}
          maxlength={maxLength}
          disabled={disabled}
          placeholderClass="text-ink-300"
        />
        {suffix && <View className="ml-2 flex-shrink-0">{suffix}</View>}
      </View>
      {error && (
        <Text className="block text-xs mt-1 ml-1" style={{ color: '#ef4444' }}>{error}</Text>
      )}
    </View>
  );
}

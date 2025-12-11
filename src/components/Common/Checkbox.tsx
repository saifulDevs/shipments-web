import { CheckIcon, MinusIcon } from '@heroicons/react/20/solid'

interface CheckboxProps {
  checked?: boolean
  indeterminate?: boolean
  onChange?: (checked: boolean) => void
  disabled?: boolean
  className?: string
}

export default function Checkbox({ checked, indeterminate, onChange, disabled, className = '' }: CheckboxProps) {
  return (
    <div 
      className={`relative flex items-center justify-center w-5 h-5 rounded border transition-all duration-200 cursor-pointer ${
        checked || indeterminate 
          ? 'bg-blue-600 border-blue-600' 
          : 'bg-white border-gray-300 hover:border-blue-400'
      } ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      onClick={() => !disabled && onChange?.(!checked)}
    >
      {checked && !indeterminate && (
        <CheckIcon className="w-3.5 h-3.5 text-white" strokeWidth={3} />
      )}
      {indeterminate && (
        <MinusIcon className="w-3.5 h-3.5 text-white" strokeWidth={3} />
      )}
    </div>
  )
}

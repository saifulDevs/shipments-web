interface FeeInputProps {
  label: string
  value: string
  onChange: (value: string) => void
}

export default function FeeInput({ label, value, onChange }: FeeInputProps) {
  return (
    <div className="grid grid-cols-2 items-center gap-4">
      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
        {label}
      </label>
      <div className="relative rounded-md shadow-sm">
        <input
          type="text"
          className="block w-full rounded-md border-0 py-2 pl-3 text-gray-900 ring-1 ring-inset ring-gray-200 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6 bg-white"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="$0.00"
        />
      </div>
    </div>
  )
}

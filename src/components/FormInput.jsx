const baseInputClassName =
  'w-full rounded-lg border px-4 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2'

export default function FormInput({
  id,
  name,
  label,
  type = 'text',
  required = false,
  value,
  onChange,
  placeholder,
  error,
}) {
  const inputClassName = error
    ? `${baseInputClassName} border-red-500 focus:border-red-500 focus:ring-red-500/20`
    : `${baseInputClassName} border-gray-300 focus:border-violet-500 focus:ring-violet-500/20`

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-gray-900">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={inputClassName}
      />
      {error && <p className="mt-1.5 text-sm text-red-500">{error}</p>}
    </div>
  )
}
